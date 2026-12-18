/**
 * Shapes returned by the Alterera API (apps/api), as the dashboard uses them.
 * Dates arrive as ISO strings.
 */

export type Role = "super_admin" | "admin" | "operator" | "viewer";

export interface StaffUser {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  isActive: boolean;
  roles: Role[];
}

export interface Paginated<T> {
  items: T[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export interface ChannelIdentity {
  id: string;
  waId: string;
  phoneNumber: string | null;
  profileName: string | null;
  lastSeenAt: string | null;
  createdAt: string;
}

export type ConversationStatus = "open" | "closed" | "archived";

export interface Conversation {
  id: string;
  channelIdentityId: string;
  phoneNumberId: string;
  status: ConversationStatus;
  lastMessageAt: string | null;
  lastMessagePreview: string | null;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
  channelIdentity: ChannelIdentity;
}

export interface MessagingWindow {
  isOpen: boolean;
  lastInboundAt: string | null;
  expiresAt: string | null;
}

export interface ConversationDetail extends Conversation {
  messagingWindow: MessagingWindow;
}

export type MessageDirection = "inbound" | "outbound";
export type MessageStatus = "pending" | "sent" | "delivered" | "read" | "failed";
export type MessageType =
  | "text"
  | "template"
  | "image"
  | "document"
  | "audio"
  | "video"
  | "interactive"
  | "unknown";

export interface Message {
  id: string;
  conversationId: string | null;
  direction: MessageDirection;
  type: MessageType;
  status: MessageStatus;
  /** Outbound: what we sent. Inbound: Meta's raw message object. */
  content: Record<string, unknown>;
  errorCode: string | null;
  errorMessage: string | null;
  sentAt: string | null;
  deliveredAt: string | null;
  readAt: string | null;
  failedAt: string | null;
  createdAt: string;
}

export interface TemplateComponent {
  type: "HEADER" | "BODY" | "FOOTER" | "BUTTONS" | string;
  format?: string;
  text?: string;
  buttons?: Array<{ type: string; text: string; url?: string; phone_number?: string }>;
}

export interface Template {
  id: string;
  metaTemplateId: string | null;
  name: string;
  language: string;
  category: string | null;
  status: string | null;
  components: TemplateComponent[] | null;
  lastSyncedAt: string | null;
}

export interface StatsOverview {
  timeZone: string;
  generatedAt: string;
  conversations: { open: number; unread: number; unreadMessages: number };
  today: { sent: number; received: number };
  last7Days: {
    sent: number;
    received: number;
    delivered: number;
    failed: number;
    deliveryRate: number | null;
  };
  series: Array<{ date: string; inbound: number; outbound: number }>;
  needsReply: Conversation[];
  templates: { total: number; approved: number };
}

export interface SendMessageInput {
  type: "text" | "template";
  body?: string;
  templateName?: string;
  language?: string;
  components?: Array<{
    type: string;
    parameters?: Array<{ type: "text"; text: string }>;
  }>;
}
