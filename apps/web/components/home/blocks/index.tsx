"use client";

import type { Block } from "@/lib/assistant/types";
import { ConfiguratorBlock } from "./ConfiguratorBlock";
import { ContactBlock } from "./ContactBlock";
import { ProofBlock } from "./ProofBlock";
import { ServicesBlock } from "./ServicesBlock";
import { WhatsAppDemoBlock } from "./WhatsAppDemoBlock";
import { WorkBlock } from "./WorkBlock";

/** Registry: the assistant names a block, the UI decides how it looks. Unknown names render nothing. */
export function RenderBlock({ block, onAsk }: { block: Block; onAsk: (prompt: string) => void }) {
  switch (block.type) {
    case "services":
      return <ServicesBlock onAsk={onAsk} />;
    case "work":
      return <WorkBlock source={block.source} />;
    case "proof":
      return <ProofBlock />;
    case "configurator":
      return <ConfiguratorBlock preset={block.preset} />;
    case "whatsapp-demo":
      return <WhatsAppDemoBlock />;
    case "contact":
      return <ContactBlock />;
    default:
      return null;
  }
}
