import { mockReply } from "./mock";
import type { AssistantReply, ChatMessage } from "./types";

/**
 * The single place the UI asks for an answer.
 * Phase 3: replace the body with a streaming call to the Alterera API
 * (apps/api), keeping the AssistantReply shape.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- history is sent once the API is connected
export async function getReply(input: string, history: ChatMessage[]): Promise<AssistantReply> {
  return mockReply(input);
}
