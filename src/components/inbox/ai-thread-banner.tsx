"use client";

import { useState, useEffect, useCallback } from "react";
import { Hand, Undo2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { useAuth } from "@/hooks/use-auth";
import { fetchAiAccountStatus } from "@/lib/ai/account-status-cache";
import { BotCharacter } from "./ai-typing-indicator";

interface AiThreadBannerProps {
  conversationId: string;
  /** `conversations.ai_autoreply_disabled` — bot paused on this thread. */
  disabled: boolean;
  /** `conversations.ai_handoff_summary` — note the bot left on handoff. */
  handoffSummary?: string | null;
  /** Current assignee; when a human owns the thread the bot won't run,
   *  so the "AI active" banner is suppressed. */
  assignedAgentId?: string | null;
  /** The acting agent — "Take over" assigns the thread to them. */
  currentUserId?: string | null;
  /** True while the AI auto-reply is actively generating a reply. */
  isThinking?: boolean;
  /** Called after a successful toggle so the parent can patch its local
   *  conversation state (the realtime UPDATE also arrives, but this keeps
   *  the banner instant). */
  onChange?: (patch: {
    ai_autoreply_disabled: boolean;
    assigned_agent_id?: string | null;
  }) => void;
}

/**
 * Inbox banner that surfaces + controls the AI auto-reply bot per
 * conversation:
 *   - bot active here → "AI is replying automatically" + [Take over]
 *   - bot paused here → the handoff note (if any) + [Resume AI]
 * Renders nothing when the account has no auto-reply configured, or when
 * the bot is active but a human already owns the thread (nothing to do).
 */
export function AiThreadBanner({
  conversationId,
  disabled,
  handoffSummary,
  assignedAgentId,
  currentUserId,
  isThinking = false,
  onChange,
}: AiThreadBannerProps) {
  const t = useTranslations("Inbox.aiBanner");
  const { accountId } = useAuth();
  const [autoReplyOn, setAutoReplyOn] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  // Optimistic local mirror of the pause flag so the banner flips
  // instantly on click; re-seeds whenever the thread (or its server
  // state via realtime) changes.
  const [paused, setPaused] = useState(disabled);
  useEffect(() => setPaused(disabled), [conversationId, disabled]);

  useEffect(() => {
    if (!accountId) return;
    let alive = true;
    fetchAiAccountStatus(accountId).then((s) => alive && setAutoReplyOn(s.autoReplyOn));
    return () => {
      alive = false;
    };
  }, [accountId]);

  const toggle = useCallback(
    async (paused: boolean) => {
      setBusy(true);
      try {
        const res = await fetch(`/api/ai/autoreply/${conversationId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // "Take over" also assigns the thread to the acting agent.
          body: JSON.stringify({ paused, assign_to_me: paused }),
        });
        if (!res.ok) {
          const j = await res.json().catch(() => ({}));
          toast.error(j?.error ?? t("updateError"));
          return;
        }
        setPaused(paused);
        onChange?.({
          ai_autoreply_disabled: paused,
          // Take over assigns to the acting agent; resume releases only
          // the caller's own assignment. The realtime UPDATE reconciles
          // the exact value either way.
          ...(paused
            ? currentUserId
              ? { assigned_agent_id: currentUserId }
              : {}
            : { assigned_agent_id: null }),
        });
        toast.success(paused ? t("tookOver") : t("resumed"));
      } catch {
        toast.error(t("networkError"));
      } finally {
        setBusy(false);
      }
    },
    [conversationId, currentUserId, onChange, t],
  );

  // Account has no auto-reply → nothing to show. (Still loading → nothing.)
  if (!autoReplyOn) return null;

  // Paused here (a human took over, or the model handed off).
  if (paused) {
    return (
      <Banner tone="paused">
        <div className="flex min-w-0 items-center gap-2">
          <BotCharacter conversationId={conversationId} state="paused" size="sm" />
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">{t("pausedTitle")}</p>
            {handoffSummary && (
              <p className="truncate text-[10px] text-muted-foreground" title={handoffSummary}>
                {handoffSummary}
              </p>
            )}
          </div>
        </div>
        <BannerButton onClick={() => toggle(false)} busy={busy} icon={Undo2}>
          {t("resume")}
        </BannerButton>
      </Banner>
    );
  }

  // Active, but a human already owns it → the bot won't fire; no banner.
  if (assignedAgentId) return null;

  // Active on this thread — morphs into a filled typing indicator when thinking.
  return (
    <Banner tone={isThinking ? "typing" : "active"}>
      <div className="flex min-w-0 items-center gap-2">
        <BotCharacter
          conversationId={conversationId}
          state={isThinking ? "thinking" : "active"}
          size="sm"
        />
        {isThinking ? (
          <div className="flex items-center gap-1.5 font-medium text-sky-600 dark:text-sky-300">
            <span>AI is typing</span>
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              <span className="h-1 w-1 rounded-full bg-current animate-[aiTypingBounce_1.1s_ease-in-out_infinite]" />
              <span className="h-1 w-1 rounded-full bg-current animate-[aiTypingBounce_1.1s_ease-in-out_150ms_infinite]" />
              <span className="h-1 w-1 rounded-full bg-current animate-[aiTypingBounce_1.1s_ease-in-out_300ms_infinite]" />
            </span>
          </div>
        ) : (
          <span className="truncate font-medium text-foreground">
            AI is replying in this chat
          </span>
        )}
      </div>
      {!isThinking && (
        <BannerButton onClick={() => toggle(true)} busy={busy} icon={Hand}>
          {t("takeOver")}
        </BannerButton>
      )}
    </Banner>
  );
}

function Banner({
  tone,
  children,
}: {
  tone: "active" | "typing" | "paused";
  children: React.ReactNode;
}) {
  return (
    <div className="pointer-events-none flex justify-center px-3 py-1.5">
      <div
        role={tone === "typing" ? "status" : undefined}
        aria-live={tone === "typing" ? "polite" : undefined}
        className={cn(
          "pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-full border text-xs shadow-md backdrop-blur-md transition-all duration-200",
          tone === "typing"
            ? "border-sky-500/40 bg-sky-500/15 px-3.5 py-1.5 shadow-[0_4px_20px_-4px_rgba(56,189,248,0.3)] dark:bg-sky-500/20"
            : "border-border/80 bg-card/95 py-1 pl-2 pr-1.5",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function BannerButton({
  onClick,
  busy,
  icon: Icon,
  children,
}: {
  onClick: () => void;
  busy: boolean;
  icon: typeof Hand;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="inline-flex flex-shrink-0 items-center gap-1 rounded-full border border-border/80 bg-secondary/80 px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-60"
    >
      {busy ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : (
        <Icon className="h-3 w-3" />
      )}
      {children}
    </button>
  );
}
