import React from "react";
import Link from "next/link";

export const PARSONA_LOGO_PATH_OUTER =
  "M62.0004 71V68C62.0004 67.606 61.9228 67.2159 61.7721 66.8518C61.6213 66.488 61.4004 66.1573 61.1218 65.8785C60.8431 65.6 60.5123 65.379 60.1485 65.2283C59.7845 65.0776 59.3943 64.9999 59.0004 64.9999H46.9994C43.0211 64.9999 39.2057 63.4196 36.3926 60.6065C33.5795 57.7935 31.9991 53.9783 31.999 50C31.999 48.0302 32.387 46.0796 33.1409 44.2597C33.8947 42.4398 34.9996 40.7863 36.3925 39.3934C37.7855 38.0005 39.4391 36.8956 41.259 36.1418C43.0789 35.388 45.0295 35 46.9994 35.0001H58.9995C59.3934 35.0002 59.7838 34.9227 60.1478 34.772C60.5119 34.6212 60.8428 34.4003 61.1214 34.1217C61.4002 33.8431 61.6211 33.5123 61.7721 33.1483C61.9228 32.7843 62.0004 32.3941 62.0004 32V29H47.0001C44.2423 29 41.5115 29.5432 38.9636 30.5985C36.4158 31.6539 34.1007 33.2007 32.1507 35.1508C30.2007 37.1008 28.6538 39.4158 27.5985 41.9637C26.5431 44.5115 26 47.2423 26 50C26 55.5694 28.2125 60.9109 32.1508 64.8492C36.089 68.7874 41.4305 71 47.0001 71H62.0004Z";

export const PARSONA_LOGO_PATH_INNER =
  "M37.9987 50C37.9987 52.3869 38.9469 54.676 40.6347 56.3637C42.3224 58.0515 44.6116 58.9996 46.9984 58.9996H61.9999C63.5913 58.9996 65.1172 59.6319 66.2424 60.7571C67.3676 61.8822 67.9999 63.4083 67.9999 64.9997V70.9998H74V64.9999C74 61.8174 72.7358 58.7652 70.4854 56.5146C68.2347 54.2643 65.1825 53 61.9999 53H46.9989C46.2032 53 45.4401 52.6839 44.8775 52.1214C44.3149 51.5587 43.9988 50.7957 43.9988 50C43.9988 49.2043 44.3149 48.4413 44.8775 47.8786C45.4401 47.316 46.2032 47 46.9989 47H61.7721C64.9546 47 68.2347 45.7357 70.4854 43.4853C72.7358 41.2349 74 38.1826 74 35.0001V29H67.999V35.0001C67.999 36.5912 67.3669 38.1171 66.242 39.2423C65.117 40.3674 63.5911 40.9997 61.9999 40.9999H46.9989C45.8169 40.9998 44.6466 41.2326 43.5546 41.6849C42.4626 42.1371 41.4704 42.8001 40.6347 43.6358C39.7989 44.4716 39.1359 45.4638 38.6837 46.5557C38.2314 47.6477 37.9986 48.8181 37.9987 50Z";

export interface ParsonaLogoMarkProps {
  variant?: "primary" | "inverse" | "auto";
  size?: number;
  className?: string;
}

/**
 * Official Parsona Logo Mark from `public/logo/parsona-updated logo.svg` (primary)
 * and `public/logo/parsona-updated logo-dark.svg` (inverse / dark mode).
 * - `primary`: #080808 container with #FFFFFF symbol (for light surfaces).
 * - `inverse`: #FFFFFF container with #080808 symbol (for dark surfaces such as the footer).
 * - `auto`: adapts automatically with Tailwind `dark:` classes.
 */
export function ParsonaLogoMark({
  variant = "primary",
  size = 36,
  className = "",
}: ParsonaLogoMarkProps) {
  const isAuto = variant === "auto";
  const isInverse = variant === "inverse";

  const bgClass = isAuto
    ? "bg-[#080808] dark:bg-[#FFFFFF]"
    : isInverse
      ? "bg-[#FFFFFF]"
      : "bg-[#080808]";

  const pathClass = isAuto
    ? "fill-[#FFFFFF] dark:fill-[#080808]"
    : isInverse
      ? "fill-[#080808]"
      : "fill-[#FFFFFF]";

  return (
    <span
      className={`inline-grid place-items-center shrink-0 rounded-[10px] overflow-hidden ${bgClass} ${className}`}
      style={{
        width: size,
        height: size,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="12 12 76 76"
        fill="none"
        aria-hidden="true"
      >
        <path d={PARSONA_LOGO_PATH_OUTER} className={pathClass} />
        <path d={PARSONA_LOGO_PATH_INNER} className={pathClass} />
      </svg>
    </span>
  );
}

const ROUNDED_CLASSES = {
  none: "!rounded-none",
  sm: "!rounded",
  md: "!rounded-[6px]",
  lg: "!rounded-[10px]",
  full: "!rounded-full",
} as const;

export interface ParsonaLogoProps {
  /** Surface mode: "light" (black mark + dark text), "dark" (white mark + white text), or "auto" (follows theme). */
  mode?: "light" | "dark" | "auto";
  /** Whether to render the "Parsona" wordmark beside the logo mark. */
  showText?: boolean;
  /** Custom wordmark text (defaults to "Parsona"). */
  text?: string;
  /** Size of the square logo mark in pixels (defaults to 30). */
  logoSize?: number;
  /** Font size of the wordmark in pixels (defaults to 22). */
  textSize?: number;
  /** Corner radius preset for the logo mark (defaults to "sm" / 4px). */
  rounded?: keyof typeof ROUNDED_CLASSES;
  /** Gap between the logo mark and wordmark in pixels (defaults to 10). */
  gap?: number;
  /** Optional link destination. When provided, wraps the lockup in Next.js `<Link>`. */
  href?: string;
  /** Optional click handler (used when `href` is provided). */
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  /** Accessible label when rendered as a link (defaults to "Parsona home"). */
  ariaLabel?: string;
  className?: string;
  markClassName?: string;
  textClassName?: string;
}

/**
 * Full configurable Parsona brand lockup (mark + optional wordmark).
 */
export function ParsonaLogo({
  mode = "light",
  showText = true,
  text = "Parsona",
  logoSize = 30,
  textSize = 22,
  rounded = "sm",
  gap = 10,
  href,
  onClick,
  ariaLabel = "Parsona home",
  className = "",
  markClassName = "",
  textClassName = "",
}: ParsonaLogoProps) {
  const isAuto = mode === "auto";
  const isDark = mode === "dark";
  const roundedClass = ROUNDED_CLASSES[rounded];

  const markVariant = isAuto ? "auto" : isDark ? "inverse" : "primary";
  const textToneClass = isAuto
    ? "text-[#0A0A0A] dark:text-white"
    : isDark
      ? "text-white"
      : "text-[#0A0A0A]";

  const content = (
    <>
      <ParsonaLogoMark
        variant={markVariant}
        size={logoSize}
        className={`${roundedClass} ${markClassName}`.trim()}
      />
      {showText && (
        <span
          className={`leading-none -translate-y-[1px] mt-1 [font-family:var(--font-serif-display,var(--font-serif),Georgia,serif)] font-normal tracking-[-0.025em] ${textToneClass} ${textClassName}`.trim()}
          style={{ fontSize: textSize }}
        >
          {text}
        </span>
      )}
    </>
  );

  const containerClasses = `inline-flex items-center leading-none shrink-0 ${className}`.trim();

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={containerClasses}
        style={{ gap: showText ? gap : 0 }}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <span className={containerClasses} style={{ gap: showText ? gap : 0 }}>
      {content}
    </span>
  );
}
