"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { api, apiData } from "./api";
import type {
  Conversation,
  ConversationDetail,
  ConversationStatus,
  Message,
  Paginated,
  SendMessageInput,
  StaffUser,
  StatsOverview,
  Template,
} from "../types";

/** Polling until the API can push live updates. */
const INBOX_POLL_MS = 5_000;
const CHAT_POLL_MS = 3_000;
const STATS_POLL_MS = 30_000;
const CHAT_HISTORY_LIMIT = 100;

export const queryKeys = {
  me: ["me"] as const,
  stats: ["stats"] as const,
  conversations: (filters: ConversationFilters) => ["conversations", filters] as const,
  allConversations: ["conversations"] as const,
  conversation: (id: string) => ["conversation", id] as const,
  messages: (conversationId: string) => ["messages", conversationId] as const,
  templates: ["templates"] as const,
};

export interface ConversationFilters {
  search?: string;
  status?: ConversationStatus | "all";
  unread?: boolean;
}

const browserTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

export function useMe() {
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: () => apiData<StaffUser>("auth/me"),
    staleTime: 5 * 60_000,
  });
}

/** Staff with operator rights or higher can reply and change chat status. */
export function useCanReply() {
  const { data } = useMe();
  return !!data?.roles.some((role) => role !== "viewer");
}

export function useIsAdmin() {
  const { data } = useMe();
  return !!data?.roles.some((role) => role === "admin" || role === "super_admin");
}

export function useStats() {
  return useQuery({
    queryKey: queryKeys.stats,
    queryFn: () =>
      apiData<StatsOverview>(
        `whatsapp/stats/overview?tz=${encodeURIComponent(browserTimeZone())}`,
      ),
    refetchInterval: STATS_POLL_MS,
  });
}

export function useConversations(filters: ConversationFilters) {
  return useQuery({
    queryKey: queryKeys.conversations(filters),
    queryFn: () => {
      const params = new URLSearchParams({ limit: "50" });
      if (filters.search?.trim()) params.set("search", filters.search.trim());
      if (filters.status && filters.status !== "all") params.set("status", filters.status);
      if (filters.unread) params.set("unread", "true");
      return api<Paginated<Conversation>>(`whatsapp/conversations?${params}`);
    },
    refetchInterval: INBOX_POLL_MS,
    placeholderData: keepPreviousData,
  });
}

export function useConversation(id: string | null) {
  return useQuery({
    queryKey: queryKeys.conversation(id ?? ""),
    queryFn: () => apiData<ConversationDetail>(`whatsapp/conversations/${id}`),
    enabled: !!id,
    refetchInterval: CHAT_POLL_MS,
  });
}

export function useMessages(conversationId: string | null) {
  return useQuery({
    queryKey: queryKeys.messages(conversationId ?? ""),
    queryFn: async () => {
      const page = await api<Paginated<Message>>(
        `whatsapp/messages?conversationId=${conversationId}&limit=${CHAT_HISTORY_LIMIT}`,
      );
      // The API returns newest first; the chat reads top to bottom.
      return { ...page, items: [...page.items].reverse() };
    },
    enabled: !!conversationId,
    refetchInterval: CHAT_POLL_MS,
  });
}

export function useTemplates() {
  return useQuery({
    queryKey: queryKeys.templates,
    queryFn: () => apiData<Template[]>("whatsapp/templates"),
    staleTime: 60_000,
  });
}

export function useSyncTemplates() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => apiData<Template[]>("whatsapp/templates/sync", { method: "POST" }),
    onSuccess: (templates) => {
      client.setQueryData(queryKeys.templates, templates);
      void client.invalidateQueries({ queryKey: queryKeys.stats });
    },
  });
}

export function useMarkRead() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiData<Conversation>(`whatsapp/conversations/${id}/read`, { method: "POST" }),
    onSuccess: (_data, id) => {
      void client.invalidateQueries({ queryKey: queryKeys.conversation(id) });
      void client.invalidateQueries({ queryKey: queryKeys.allConversations });
      void client.invalidateQueries({ queryKey: queryKeys.stats });
    },
  });
}

export function useUpdateConversationStatus() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ConversationStatus }) =>
      apiData<Conversation>(`whatsapp/conversations/${id}`, {
        method: "PATCH",
        body: { status },
      }),
    onSuccess: (_data, { id }) => {
      void client.invalidateQueries({ queryKey: queryKeys.allConversations });
      void client.invalidateQueries({ queryKey: queryKeys.conversation(id) });
      void client.invalidateQueries({ queryKey: queryKeys.stats });
    },
  });
}

type MessagesPage = Paginated<Message>;

export function useSendMessage(conversationId: string) {
  const client = useQueryClient();
  const key = queryKeys.messages(conversationId);

  return useMutation({
    mutationFn: ({ input, idempotencyKey }: { input: SendMessageInput; idempotencyKey: string }) =>
      apiData<Message>(`whatsapp/conversations/${conversationId}/messages`, {
        method: "POST",
        body: input,
        headers: { "Idempotency-Key": idempotencyKey },
      }),

    // Show the message immediately as "pending"; the poll replaces it.
    onMutate: async ({ input, idempotencyKey }) => {
      await client.cancelQueries({ queryKey: key });
      const previous = client.getQueryData<MessagesPage>(key);
      const optimistic: Message = {
        id: `optimistic-${idempotencyKey}`,
        conversationId,
        direction: "outbound",
        type: input.type,
        status: "pending",
        content: { ...input },
        errorCode: null,
        errorMessage: null,
        sentAt: null,
        deliveredAt: null,
        readAt: null,
        failedAt: null,
        createdAt: new Date().toISOString(),
      };
      if (previous) {
        client.setQueryData<MessagesPage>(key, {
          ...previous,
          items: [...previous.items, optimistic],
        });
      }
      return { previous };
    },
    onError: (_error, _vars, context) => {
      if (context?.previous) client.setQueryData(key, context.previous);
    },
    onSettled: () => {
      void client.invalidateQueries({ queryKey: key });
      void client.invalidateQueries({ queryKey: queryKeys.allConversations });
      void client.invalidateQueries({ queryKey: queryKeys.conversation(conversationId) });
    },
  });
}
