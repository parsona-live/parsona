"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface OpenAiDotProps {
  state?: "active" | "thinking" | "paused";
  size?: "sm" | "md";
  className?: string;
}

/** Compact circular status dot used in the thread header badge. */
export function OpenAiDot({
  state = "active",
  size = "sm",
  className,
}: OpenAiDotProps) {
  const dim = size === "md" ? "h-2.5 w-2.5" : "h-2 w-2";

  if (state === "paused") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-block shrink-0 rounded-full border-[1.5px] border-muted-foreground/60 bg-transparent",
          dim,
          className,
        )}
      />
    );
  }

  if (state === "thinking") {
    return (
      <span
        aria-hidden="true"
        className={cn("relative inline-flex shrink-0 items-center justify-center", dim, className)}
      >
        <span className="absolute inset-[-3px] rounded-full bg-current opacity-20 animate-ping" />
        <span
          className={cn(
            "inline-block rounded-full bg-current animate-[openaiPulse_1.15s_ease-in-out_infinite]",
            dim,
          )}
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 rounded-full bg-current", dim, className)}
    />
  );
}

export type BotShape =
  | "circle"
  | "squircle"
  | "droplet"
  | "dome"
  | "bean"
  | "clover"
  | "cylinder"
  | "orb"
  | "berry";

export interface BotPreset {
  id: string;
  color: string;
  shape: BotShape;
  tiltDeg: number;
  eyeStyle: "pill" | "arc";
}

/** 9 distinct organic & geometric bot shapes with expressive moving eyes. */
export const BOT_PRESETS: BotPreset[] = [
  { id: "cocoa", color: "#8b633c", shape: "circle", tiltDeg: -10, eyeStyle: "pill" },
  { id: "coral", color: "#ef4444", shape: "squircle", tiltDeg: -6, eyeStyle: "pill" },
  { id: "flame", color: "#eb7623", shape: "droplet", tiltDeg: -8, eyeStyle: "arc" },
  { id: "honey", color: "#efa036", shape: "dome", tiltDeg: 10, eyeStyle: "arc" },
  { id: "mint", color: "#53d17a", shape: "bean", tiltDeg: 22, eyeStyle: "arc" },
  { id: "teal", color: "#57c5b6", shape: "clover", tiltDeg: -8, eyeStyle: "pill" },
  { id: "cobalt", color: "#3b82f6", shape: "cylinder", tiltDeg: 12, eyeStyle: "pill" },
  { id: "violet", color: "#8b5cf6", shape: "orb", tiltDeg: -12, eyeStyle: "arc" },
  { id: "pink", color: "#ec4899", shape: "berry", tiltDeg: 10, eyeStyle: "arc" },
];

/** Deterministically picks a bot preset for a conversation so each chat gets its own bot. */
export function pickBotForConversation(conversationId?: string | null): BotPreset {
  if (!conversationId) return BOT_PRESETS[0];
  let hash = 0;
  for (let i = 0; i < conversationId.length; i++) {
    hash = (hash * 31 + conversationId.charCodeAt(i)) >>> 0;
  }
  return BOT_PRESETS[hash % BOT_PRESETS.length];
}

interface BotCharacterProps {
  conversationId?: string | null;
  preset?: BotPreset;
  state?: "active" | "thinking" | "paused";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_PX: Record<NonNullable<BotCharacterProps["size"]>, number> = {
  sm: 28,
  md: 36,
  lg: 54,
};

/**
 * Playful geometric/organic bot character with moving eyes:
 * - `active`: smooth organic eye movement + occasional blink.
 * - `thinking`: faster curious eye movement + playful tilt/bob.
 * - `paused`: dimmed body with relaxed sleeping eyes.
 */
export function BotCharacter({
  conversationId,
  preset,
  state = "active",
  size = "md",
  className,
}: BotCharacterProps) {
  const bot = preset ?? pickBotForConversation(conversationId);
  const px = SIZE_PX[size];
  const isThinking = state === "thinking";
  const isPaused = state === "paused";

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn(
        "shrink-0 select-none overflow-visible",
        isThinking && "animate-[botFloat_1.15s_ease-in-out_infinite]",
        isPaused && "opacity-65 saturate-75",
        className,
      )}
    >
      {/* 9 custom body shapes */}
      {(bot.shape === "circle" || bot.shape === "orb" || bot.shape === "berry") && (
        <circle cx="18" cy="18" r="15" fill={bot.color} />
      )}
      {bot.shape === "squircle" && (
        <rect
          x="3.5"
          y="3.5"
          width="29"
          height="29"
          rx="10"
          transform={`rotate(${bot.tiltDeg} 18 18)`}
          fill={bot.color}
        />
      )}
      {bot.shape === "droplet" && (
        <path
          d="M18 2.5C22.5 7 32 14.5 32 22.5C32 29.5 25.8 34 18 34C10.2 34 4 29.5 4 22.5C4 14.5 13.5 7 18 2.5Z"
          transform={`rotate(${bot.tiltDeg} 18 18)`}
          fill={bot.color}
        />
      )}
      {bot.shape === "dome" && (
        <path
          d="M4 24C4 12.5 10 5.5 18 5.5C26 5.5 32 12.5 32 24C32 29.5 27.5 32.5 18 32.5C8.5 32.5 4 29.5 4 24Z"
          transform={`rotate(${bot.tiltDeg} 18 18)`}
          fill={bot.color}
        />
      )}
      {bot.shape === "bean" && (
        <rect
          x="2.5"
          y="8"
          width="31"
          height="20"
          rx="10"
          transform={`rotate(${bot.tiltDeg} 18 18)`}
          fill={bot.color}
        />
      )}
      {bot.shape === "clover" && (
        <g transform={`rotate(${bot.tiltDeg} 18 18)`} fill={bot.color}>
          <circle cx="12.5" cy="12.5" r="8.5" />
          <circle cx="23.5" cy="12.5" r="8.5" />
          <circle cx="12.5" cy="23.5" r="8.5" />
          <circle cx="23.5" cy="23.5" r="8.5" />
          <rect x="9" y="9" width="18" height="18" />
        </g>
      )}
      {bot.shape === "cylinder" && (
        <rect
          x="5.5"
          y="3"
          width="25"
          height="30"
          rx="10"
          transform={`rotate(${bot.tiltDeg} 18 18)`}
          fill={bot.color}
        />
      )}

      {/* Expressive moving eyes */}
      <g transform={`rotate(${bot.tiltDeg * 0.45} 18 18)`}>
        {isPaused ? (
          <g stroke="#141518" strokeWidth="2.4" strokeLinecap="round">
            <line x1="11.8" y1="18.5" x2="15.8" y2="18.5" />
            <line x1="20.2" y1="18.5" x2="24.2" y2="18.5" />
          </g>
        ) : (
          <g
            className={cn(
              "origin-[18px_18px]",
              isThinking
                ? "animate-[botEyesThink_1.2s_ease-in-out_infinite]"
                : "animate-[botEyesLook_5.2s_ease-in-out_infinite]",
            )}
          >
            {bot.eyeStyle === "arc" ? (
              <g stroke="#141518" strokeWidth="3.2" strokeLinecap="round" fill="none">
                <path d="M11 19.5C11.8 15.8 15.6 15.8 16.4 19.5" />
                <path d="M19.6 19.5C20.4 15.8 24.2 15.8 25 19.5" />
              </g>
            ) : (
              <>
                <rect x="12" y="13.8" width="4.1" height="8.4" rx="2.05" fill="#141518" />
                <rect x="19.9" y="13.8" width="4.1" height="8.4" rx="2.05" fill="#141518" />
              </>
            )}
          </g>
        )}
      </g>
    </svg>
  );
}

const WAVE_OFFSETS = [
  "-translate-y-1.5",
  "translate-y-2.5",
  "-translate-y-3",
  "translate-y-3",
  "-translate-y-2.5",
  "translate-y-2",
  "-translate-y-1",
  "translate-y-1.5",
  "-translate-y-2",
];

/**
 * Showcase strip of all 9 bot characters arranged in a playful staggered
 * wave — displayed on the AI Agents page. Shuffles client-side on mount.
 */
export function BotCrewBanner({ className }: { className?: string }) {
  const [bots, setBots] = useState<BotPreset[]>(BOT_PRESETS);

  useEffect(() => {
    const copy = [...BOT_PRESETS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setBots(copy);
  }, []);

  return (
    <div
      className={cn(
        "relative flex flex-wrap items-center justify-center gap-4 sm:gap-6 overflow-hidden rounded-2xl border border-border/80 bg-[#0b0c0e] px-6 py-7 shadow-sm",
        className,
      )}
    >
      {bots.map((bot, idx) => (
        <div
          key={bot.id}
          className={cn(
            "transition-transform duration-300 hover:scale-110",
            WAVE_OFFSETS[idx % WAVE_OFFSETS.length],
          )}
          title={bot.id}
        >
          <BotCharacter preset={bot} state="active" size="lg" />
        </div>
      ))}
    </div>
  );
}
