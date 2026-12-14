import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CORRELATION_ID_HEADER } from '../../../../common/constants/correlation-id.constant.js';
import { CorrelationIdService } from '../../../../common/services/correlation-id.service.js';
import { mapMetaError, type MetaApiError } from './meta-error.mapper.js';

@Injectable()
export class MetaGraphClient {
  private readonly logger = new Logger(MetaGraphClient.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly correlationIdService: CorrelationIdService,
  ) {}

  private get baseUrl(): string {
    const version = this.configService.getOrThrow<string>(
      'META_GRAPH_API_VERSION',
    );
    return `https://graph.facebook.com/${version}`;
  }

  async post<T>(
    path: string,
    body: Record<string, unknown>,
    correlationId?: string,
  ): Promise<T> {
    return this.request<T>('POST', path, body, correlationId);
  }

  async get<T>(path: string, correlationId?: string): Promise<T> {
    return this.request<T>('GET', path, undefined, correlationId);
  }

  private async request<T>(
    method: 'GET' | 'POST',
    path: string,
    body?: Record<string, unknown>,
    correlationId?: string,
  ): Promise<T> {
    const accessToken = this.configService.getOrThrow<string>(
      'WHATSAPP_ACCESS_TOKEN',
    );
    const url = `${this.baseUrl}${path}`;
    const requestCorrelationId =
      correlationId ?? this.correlationIdService.get();

    const headers: Record<string, string> = {
      Authorization: `Bearer ${accessToken}`,
      [CORRELATION_ID_HEADER]: requestCorrelationId,
    };

    if (body) {
      headers['Content-Type'] = 'application/json';
    }

    // Each attempt is bounded so callers (e.g. an OTP request with a 10s budget) get an
    // answer instead of hanging; only failures that can change on retry are retried.
    const timeoutMs = this.configService.get<number>('META_TIMEOUT_MS', 4000);
    const maxAttempts = 2;

    for (let attempt = 1; ; attempt += 1) {
      const startedAt = Date.now();
      let status: number | undefined;
      let metaError: MetaApiError | undefined;
      try {
        const response = await fetch(
          url,
          method === 'POST'
            ? {
                method,
                headers,
                body: JSON.stringify(body),
                signal: AbortSignal.timeout(timeoutMs),
              }
            : { method, headers, signal: AbortSignal.timeout(timeoutMs) },
        );
        status = response.status;
        const data = (await response.json().catch(() => ({}))) as T & {
          error?: MetaApiError;
        };
        if (response.ok) return data;
        metaError = data.error;
      } catch (error) {
        // Network failure or timeout: no response from Meta.
        const cause = (error as { cause?: { code?: string } }).cause?.code;
        const name = (error as { name?: string }).name;
        this.logger.error({
          correlationId: requestCorrelationId,
          path,
          method,
          attempt,
          durationMs: Date.now() - startedAt,
          reason:
            name === 'TimeoutError'
              ? `timeout after ${timeoutMs}ms`
              : (cause ?? String(error)),
          message: 'Meta Graph API unreachable',
        });
        if (attempt < maxAttempts) {
          await this.delay(300);
          continue;
        }
        throw mapMetaError(error);
      }

      // Meta answered with an error.
      this.logger.error({
        correlationId: requestCorrelationId,
        path,
        method,
        attempt,
        status,
        durationMs: Date.now() - startedAt,
        metaError,
        message: 'Meta Graph API request failed',
      });
      if (this.isRetryable(status) && attempt < maxAttempts) {
        await this.delay(500);
        continue;
      }
      throw mapMetaError({ response: { data: { error: metaError } } });
    }
  }

  private isRetryable(status: number | undefined): boolean {
    return status === 429 || (status !== undefined && status >= 500);
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
