import { ArrowSquareOutIcon, PhoneIcon } from "@phosphor-icons/react";
import { component, fillPlaceholders, scopedValues } from "@/lib/templates";
import type { Template } from "@/lib/types";

/** A WhatsApp-style bubble showing how the template will look to the customer. */
export function TemplatePreview({
  template,
  values = {},
}: {
  template: Template;
  values?: Record<string, string>;
}) {
  const header = component(template, "HEADER");
  const body = component(template, "BODY");
  const footer = component(template, "FOOTER");
  const buttons = component(template, "BUTTONS")?.buttons ?? [];

  return (
    <div className="chat-wallpaper p-4">
      <div className="max-w-sm bg-bubble-out text-sm shadow-[0_1px_0.5px_rgb(0_0_0/0.08)]">
        <div className="space-y-1.5 px-3 pt-2.5 pb-2">
          {header?.text && (
            <p className="font-semibold">{fillPlaceholders(header.text, scopedValues(values, "header"))}</p>
          )}
          {header?.format && header.format.toUpperCase() !== "TEXT" && (
            <div className="grid h-24 place-items-center bg-foreground/5 font-mono text-[10px] text-muted-foreground uppercase">
              {header.format} header
            </div>
          )}
          {body?.text && (
            <p className="break-words whitespace-pre-wrap">
              {fillPlaceholders(body.text, scopedValues(values, "body"))}
            </p>
          )}
          {footer?.text && <p className="text-xs text-muted-foreground">{footer.text}</p>}
        </div>
        {buttons.length > 0 && (
          <div className="divide-y divide-foreground/10 border-t border-foreground/10">
            {buttons.map((button) => (
              <div
                key={`${button.type}-${button.text}`}
                className="flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-sky-700 dark:text-sky-300"
              >
                {button.type === "URL" && <ArrowSquareOutIcon className="size-3.5" />}
                {button.type === "PHONE_NUMBER" && <PhoneIcon className="size-3.5" />}
                {button.text}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
