import { Briefcase, MessageCircle, Sparkles, Star, Wand2, type LucideIcon } from "lucide-react";

export interface Starter {
  label: string;
  prompt: string;
  icon: LucideIcon;
}

/** Suggested prompts. Most visitors tap instead of typing, so these are the main menu. */
export const starters: Starter[] = [
  { label: "What do you build?", prompt: "What do you build?", icon: Sparkles },
  { label: "Show me your work", prompt: "Show me your work", icon: Briefcase },
  { label: "Plan my project", prompt: "Plan my project", icon: Wand2 },
  { label: "WhatsApp API demo", prompt: "Show me the WhatsApp OTP demo", icon: MessageCircle },
  { label: "Why Alterera?", prompt: "Why should I choose Alterera?", icon: Star },
];

/** Example questions the hero composer cycles through. */
export const placeholders = [
  "Ask Alterera anything…",
  "I need a website for my clinic…",
  "Can you build a school management app?",
  "How would AI help my support team?",
  "Show me your SaaS projects…",
];
