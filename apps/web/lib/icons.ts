import { Bot, Cloud, Globe, Layers, Smartphone, type LucideIcon } from "lucide-react";

/** Line icons for the five services, keyed by their page. One icon style site-wide. */
export const serviceIcons: Record<string, LucideIcon> = {
  "/services/ai-solutions": Bot,
  "/services/saas-development": Layers,
  "/services/web-development": Globe,
  "/services/app-development": Smartphone,
  "/services/devops-solutions": Cloud,
};
