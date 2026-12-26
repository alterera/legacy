/**
 * Contract between the chat UI and whatever answers it.
 * Today a local mock answers (./mock.ts). In Phase 3 the API returns the
 * same shape: text plus at most one UI block the frontend knows how to draw.
 * The model never sends markup or prices, only a block name and safe params.
 */

export type ProjectType = "website" | "app" | "saas" | "ai" | "commerce" | "custom";

export type Block =
  | { type: "services" }
  | { type: "work"; source: "case-studies" | "products" }
  | { type: "proof" }
  | { type: "configurator"; preset?: ProjectType }
  | { type: "whatsapp-demo" }
  | { type: "contact" };

export interface AssistantReply {
  text: string;
  block?: Block;
  /** Follow-up prompts shown as chips under the answer. */
  suggestions?: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  block?: Block;
  suggestions?: string[];
  /** True while the answer is still being revealed. */
  streaming?: boolean;
}

/** A case study or product card, resolved on the server from Sanity. */
export interface WorkItem {
  name: string;
  href: string;
  image?: string | null;
  category?: string | null;
  industry?: string | null;
}
