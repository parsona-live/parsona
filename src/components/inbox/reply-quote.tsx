"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChannelType, Message } from "@/types";
import { useTranslations } from "next-intl";

interface ReplyQuoteProps {
  /** Sender label of the quoted message: "You" for our own messages,
   *  contact name for customer-sent messages. Caller resolves this — the
   *  quote component doesn't see the parent Message. */
  authorLabel: string;
  /** Compact text preview. Falls back to a placeholder for media types. */
  preview: string;
  /** Present → renders the composer-chip variant with an X button. Absent →
   *  renders the embedded-in-bubble variant. */
  onDismiss?: () => void;
  /** True when embedded inside an outbound bubble, so the quote adapts to
   *  the channel's outbound surface instead of the neutral inbound surface. */
  onPrimary?: boolean;
  /** Channel theme for embedded bubble quotes. */
  channel?: ChannelType;
}

export function ReplyQuote({
  authorLabel,
  preview,
  onDismiss,
  onPrimary = false,
  channel = "whatsapp",
}: ReplyQuoteProps) {
  const t = useTranslations("Inbox.replyQuote");
  const isChip = !!onDismiss;
  const isSocialOutbound = !isChip && onPrimary && (channel === "instagram" || channel === "facebook");

  const borderClass = isChip
    ? "border-[#00a884] dark:border-[#25d366]"
    : isSocialOutbound
      ? "border-white/70"
      : channel === "instagram"
        ? "border-[#7000ff] dark:border-[#c084fc]"
        : channel === "facebook"
          ? "border-[#0084ff] dark:border-[#3897f0]"
          : "border-[#00a884] dark:border-[#25d366]";

  const bgClass = isChip
    ? "rounded-md bg-muted/80"
    : isSocialOutbound
      ? "mb-1.5 rounded-md bg-white/15"
      : "mb-1.5 rounded-md bg-black/5 dark:bg-white/10";

  const authorClass = isSocialOutbound
    ? "text-white"
    : channel === "instagram"
      ? "text-[#7000ff] dark:text-[#c084fc]"
      : channel === "facebook"
        ? "text-[#0084ff] dark:text-[#3897f0]"
        : "text-[#008069] dark:text-[#25d366]";

  const previewClass = isSocialOutbound
    ? "text-white/90 font-normal"
    : "text-foreground/80";

  return (
    <div
      className={cn(
        "flex items-start gap-2 border-l-[3px] px-2 py-1",
        borderClass,
        bgClass,
      )}
    >
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className={cn("truncate text-[11px] font-medium", authorClass)}>
          {authorLabel}
        </div>
        {/* Wrap the preview instead of truncating to a single line.
         *  `truncate` (white-space: nowrap) forced the quote onto one
         *  impossibly-wide line and — because the parent flex chain
         *  lacked `min-w-0` at every step — pushed the entire inbox
         *  layout wider, shoving the contact sidebar off-screen.
         *  `break-words` also wraps long URLs that have no whitespace
         *  to break on. Issue #165. */}
        <div className={cn("whitespace-pre-wrap break-words text-xs", previewClass)}>
          {preview}
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t("cancelReply")}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

/** Build the one-line preview text shown inside a reply quote. */
export function buildReplyPreview(message: Message, t: ReturnType<typeof useTranslations>): string {
  if (message.content_text) return message.content_text;
  switch (message.content_type) {
    case "image":
      return t("photo");
    case "video":
      return t("video");
    case "audio":
      return t("audio");
    case "document":
      return t("document");
    case "location":
      return t("location");
    case "template":
      return t("template");
    default:
      return t("message");
  }
}
