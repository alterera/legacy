import type { SendMessageInput, Template, TemplateComponent } from "./types";

export function component(template: Template, type: string): TemplateComponent | undefined {
  return template.components?.find((c) => c.type.toUpperCase() === type);
}

/** Positional placeholders such as {{1}} and {{2}}, in order of first use. */
export function placeholders(text: string | undefined): string[] {
  if (!text) return [];
  const found = [...text.matchAll(/\{\{\s*(\d+)\s*\}\}/g)].map((m) => m[1]);
  return [...new Set(found)].sort((a, b) => Number(a) - Number(b));
}

export function fillPlaceholders(text: string, values: Record<string, string>): string {
  return text.replace(/\{\{\s*(\d+)\s*\}\}/g, (match, key: string) => values[key]?.trim() || match);
}

export function isApproved(template: Template): boolean {
  return template.status?.toUpperCase() === "APPROVED";
}

/**
 * Phase 1 sends templates whose only variables are text in the header and
 * body. Media headers and dynamic button URLs need extra input we don't
 * collect yet.
 */
export function unsupportedReason(template: Template): string | null {
  const header = component(template, "HEADER");
  if (header?.format && header.format.toUpperCase() !== "TEXT") {
    return `${header.format.toLowerCase()} headers aren't supported yet`;
  }
  const buttons = component(template, "BUTTONS")?.buttons ?? [];
  if (buttons.some((b) => b.url && placeholders(b.url).length > 0)) {
    return "dynamic button links aren't supported yet";
  }
  return null;
}

export interface TemplateVariables {
  header: string[];
  body: string[];
}

export function templateVariables(template: Template): TemplateVariables {
  return {
    header: placeholders(component(template, "HEADER")?.text),
    body: placeholders(component(template, "BODY")?.text),
  };
}

/** Builds the API payload; values are keyed "header:1" / "body:1". */
export function buildTemplateMessage(
  template: Template,
  values: Record<string, string>,
): SendMessageInput {
  const vars = templateVariables(template);
  const components: NonNullable<SendMessageInput["components"]> = [];

  if (vars.header.length) {
    components.push({
      type: "header",
      parameters: vars.header.map((key) => ({ type: "text", text: values[`header:${key}`]?.trim() ?? "" })),
    });
  }
  if (vars.body.length) {
    components.push({
      type: "body",
      parameters: vars.body.map((key) => ({ type: "text", text: values[`body:${key}`]?.trim() ?? "" })),
    });
  }

  return {
    type: "template",
    templateName: template.name,
    language: template.language,
    ...(components.length ? { components } : {}),
  };
}

export function scopedValues(values: Record<string, string>, scope: "header" | "body") {
  return Object.fromEntries(
    Object.entries(values)
      .filter(([key]) => key.startsWith(`${scope}:`))
      .map(([key, value]) => [key.slice(scope.length + 1), value]),
  );
}

export function prettyName(name: string): string {
  return name.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}
