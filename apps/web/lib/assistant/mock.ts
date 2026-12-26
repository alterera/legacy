/**
 * Guided answers for the preview, before the LLM is connected.
 * Every fact here comes from lib/site.ts: no invented prices, clients or timelines.
 */
import { services, yearsInBusiness } from "@/lib/site";
import type { AssistantReply, ProjectType } from "./types";

const FOLLOW_UPS = {
  start: ["What do you build?", "Show me your work", "Plan my project"],
  afterWork: ["Plan my project", "What do clients say?", "Talk to the team"],
  afterServices: ["Plan my project", "Show me your work", "How does pricing work?"],
  afterPlan: ["Show me your work", "Talk to the team"],
};

const has = (text: string, pattern: RegExp) => pattern.test(text);

/** Guess the kind of project from free text, to preset the planner. */
export function detectProjectType(text: string): ProjectType | undefined {
  const t = text.toLowerCase();
  if (has(t, /e-?commerce|quick.?commerce|marketplace|online (shop|store)|delivery|blinkit|zepto|swiggy|zomato|grocery/)) return "commerce";
  if (has(t, /\bai\b|chatbot|automation|llm|gpt|agent|machine learning/)) return "ai";
  if (has(t, /saas|subscription|multi.?tenant|crm|erp|\bplatform\b/)) return "saas";
  if (has(t, /\bapps?\b|android|ios|iphone|mobile|uber|ola/)) return "app";
  if (has(t, /website|landing page|web ?site|portfolio site|blog/)) return "website";
  return undefined;
}

const SERVICE_PRESET: Record<string, ProjectType> = {
  "/services/ai-solutions": "ai",
  "/services/saas-development": "saas",
  "/services/web-development": "website",
  "/services/app-development": "app",
  "/services/devops-solutions": "custom",
};

export function mockReply(input: string): AssistantReply {
  const t = input.toLowerCase().trim();
  const years = yearsInBusiness();

  // A single service, e.g. "Tell me about Web Development"
  const service = services.find((s) => t.includes(s.title.toLowerCase()));
  if (service) {
    return {
      text: `${service.title}: ${service.short} Want to see what yours could look like? Pick what you need and I'll turn it into a project brief.`,
      block: { type: "configurator", preset: SERVICE_PRESET[service.href] },
      suggestions: FOLLOW_UPS.afterPlan,
    };
  }

  if (has(t, /^(hi|hello|hey|hii+|namaste|good (morning|afternoon|evening))\b/) && t.length < 30) {
    return {
      text: "Hi! I'm Alterera's guide. I can show you what we build and the work we've shipped, or help you plan a project. Where would you like to start?",
      suggestions: FOLLOW_UPS.start,
    };
  }

  if (has(t, /\b(talk|call|contact|book|meeting|meet|human|someone|reach|email|phone)\b/)) {
    return {
      text: "Happy to connect you with the team. Pick whatever's easiest for you:",
      block: { type: "contact" },
    };
  }

  if (has(t, /whatsapp|\botp\b|\bsms\b|notification|bulk messag/)) {
    return {
      text: "We build messaging on Meta's official WhatsApp Business Platform: OTPs, order updates and two-way support inboxes your team can reply from. Here's a simulation of an OTP going out.",
      block: { type: "whatsapp-demo" },
      suggestions: ["Plan my project", "Talk to the team"],
    };
  }

  if (has(t, /pric|cost|budget|quot|estimat|how much|charges?|rates?\b/)) {
    return {
      text: "Every project is priced on its scope, so there's no one-size price tag. Configure what you need below and our team will send you a quote for exactly that.",
      block: { type: "configurator", preset: detectProjectType(t) },
      suggestions: FOLLOW_UPS.afterPlan,
    };
  }

  if (has(t, /\bproducts?\b|ready.?made|off.?the.?shelf|template/)) {
    return {
      text: "These are ready-made products you can launch faster than a fully custom build. Open one to see the details.",
      block: { type: "work", source: "products" },
      suggestions: FOLLOW_UPS.afterWork,
    };
  }

  if (has(t, /review|testimonial|clients? say|trust|why (alterera|you|choose|should)|experience|track record|numbers|stats|say about/)) {
    return {
      text: `In ${years}+ years we've delivered 50+ projects across 5 industries. Here's what some of our clients say.`,
      block: { type: "proof" },
      suggestions: ["Show me your work", "Plan my project"],
    };
  }

  if (has(t, /case stud|portfolio|your work|past work|previous work|projects|clients|examples?|showcase|shipped/)) {
    return {
      text: "Here's some of the work we've shipped for clients. Open any project for the full story.",
      block: { type: "work", source: "case-studies" },
      suggestions: FOLLOW_UPS.afterWork,
    };
  }

  if (has(t, /who are you|about (you|alterera|the company|us)|where are you|located|location|address|office|team|company/)) {
    return {
      text: `Alterera Networks is a software enterprise based in Guwahati, India. For ${years}+ years we've designed, built and run SaaS platforms, web and mobile apps and cloud infrastructure for growing businesses.`,
      block: { type: "proof" },
      suggestions: ["What do you build?", "Talk to the team"],
    };
  }

  if (has(t, /services?|what (do|can) you (do|offer|build|make)|offer|capabilit|help with|what you build/)) {
    return {
      text: "We design, build and run software end to end. These are the five things we do most. Tap one to dig in.",
      block: { type: "services" },
      suggestions: FOLLOW_UPS.afterServices,
    };
  }

  const preset = detectProjectType(t);
  if (preset || has(t, /build|develop|create|make|need an?|want an?|mvp|idea|startup|plan my project/)) {
    const intro =
      preset === "commerce"
        ? "A commerce or delivery platform is usually a customer app, a store dashboard, a delivery partner app and an admin panel on one shared backend. We build all of it end to end."
        : preset === "ai"
          ? "We build AI assistants, automation and insights on top of your own data and tools."
          : "Yes, we can build that.";
    return {
      text: `${intro} Let's shape it together: pick what you need and I'll turn it into a project brief our team can quote.`,
      block: { type: "configurator", preset },
      suggestions: FOLLOW_UPS.afterPlan,
    };
  }

  return {
    text: "I'm in preview, so for now I answer a guided set of topics. Here's what I can help with, or you can talk to the team directly.",
    suggestions: ["What do you build?", "Show me your work", "Plan my project", "Talk to the team"],
  };
}
