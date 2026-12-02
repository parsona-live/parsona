
"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { useTotalUnread } from "@/hooks/use-total-unread";
import { useUnreadNotifications } from "@/hooks/use-unread-notifications";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { NotificationsSheet } from "@/components/notifications/notifications-sheet";
import { useTranslations } from "next-intl";

import {
  Bell,
  Bot,
  Building2,
  ChevronDown,
  Coins,
  CreditCard,
  Crown,
  FileText,
  GitBranch,
  Grip,
  Database,
  Inbox,
  KeyRound,
  LayoutGrid,
  Layers,
  LogOut,
  Mail,
  MessagesCircle,
  MessageSquare,
  ChevronRight,
  Menu,
  Megaphone,
  Palette,
  PlugZap,
  Blocks,
  Settings,
  Share2,
  Sparkles,
  Shield,
  ShieldAlert,
  

  Tags,
  User,
  UserCog,
  Contact,
  UsersRound,
  Workflow,
  X,
  Zap,
} from "lucide-react";

import type { AccountRole } from "@/lib/auth/roles";
import { ParsonaLogo } from "@/components/ui/parsona-logo";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// ======================================================
// ROLE CONFIGURATION
// ======================================================

const ROLE_CHIP: Record<
  AccountRole,
  {
    icon: typeof Crown;
    labelKey: string;
    className: string;
  }
> = {
  owner: {
    icon: Crown,
    labelKey: "roleOwner",
    className:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },
  admin: {
    icon: Shield,
    labelKey: "roleAdmin",
    className:
      "border-primary/30 bg-primary/10 text-primary",
  },
  agent: {
    icon: UserCog,
    labelKey: "roleAgent",
    className:
      "border-border bg-muted text-muted-foreground",
  },
  viewer: {
    icon: User,
    labelKey: "roleViewer",
    className:
      "border-border bg-card text-muted-foreground",
  },
};

// ======================================================
// ICON COLOR SYSTEM
// ======================================================

const ICON_COLORS = {
  dashboard: {
    icon: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/40",
  },
  inbox: {
    icon: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  notifications: {
    icon: "text-sky-600 dark:text-sky-400",
    bg: "bg-sky-50 dark:bg-sky-950/40",
  },
  contacts: {
    icon: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/40",
  },
  context: {
    icon: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-50 dark:bg-purple-950/40",
  },
  pipelines: {
    icon: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-50 dark:bg-indigo-950/40",
  },
  broadcasts: {
    icon: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-950/40",
  },
  automations: {
    icon: "text-pink-600 dark:text-pink-400",
    bg: "bg-pink-50 dark:bg-pink-950/40",
  },
  flows: {
    icon: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950/40",
  },
  business: {
    icon: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/40",
  },
  agents: {
    icon: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-50 dark:bg-cyan-950/40",
  },
  settings: {
    icon: "text-slate-600 dark:text-slate-400",
    bg: "bg-slate-100 dark:bg-slate-800/70",
  },
  settingsOverview: {
    icon: "text-slate-600 dark:text-slate-400",
    bg: "bg-slate-100 dark:bg-slate-800/70",
  },
  settingsBilling: {
    icon: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  settingsProfile: {
    icon: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/40",
  },
  settingsSecurity: {
    icon: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950/40",
  },
  settingsAppearance: {
    icon: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-50 dark:bg-purple-950/40",
  },
  settingsWhatsapp: {
    icon: "text-green-600 dark:text-green-400",
    bg: "bg-green-50 dark:bg-green-950/40",
  },
  settingsChannels: {
    icon: "text-sky-600 dark:text-sky-400",
    bg: "bg-sky-50 dark:bg-sky-950/40",
  },
  settingsTemplates: {
    icon: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/40",
  },
  settingsQuickReplies: {
    icon: "text-yellow-600 dark:text-yellow-500",
    bg: "bg-yellow-50 dark:bg-yellow-950/40",
  },
  settingsInbox: {
    icon: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-50 dark:bg-teal-950/40",
  },
  settingsFields: {
    icon: "text-fuchsia-600 dark:text-fuchsia-400",
    bg: "bg-fuchsia-50 dark:bg-fuchsia-950/40",
  },
  settingsDeals: {
    icon: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-950/40",
  },
  settingsEmail: {
    icon: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-50 dark:bg-cyan-950/40",
  },
  settingsMembers: {
    icon: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/40",
  },
  settingsApi: {
    icon: "text-zinc-600 dark:text-zinc-400",
    bg: "bg-zinc-100 dark:bg-zinc-800/70",
  },
} as const;

// ======================================================
// NAVIGATION TYPES
// ======================================================

interface NavItem {
  href: string;
  label?: string;
  labelKey?: string;
  icon: typeof Grip;
  colors: {
    icon: string;
    bg: string;
  };
  beta?: boolean;
}

interface NavGroup {
  id: string;
  label: string;
  icon: typeof Grip;
  colors: {
    icon: string;
    bg: string;
  };
  children: NavItem[];
}

// ======================================================
// PRIMARY NAVIGATION
// Original routes are preserved
// ======================================================

const mainNavItems: NavItem[] = [
  {
    href: "/dashboard",
    labelKey: "dashboard",
    icon: Grip,
    colors: ICON_COLORS.dashboard,
  },
  {
    href: "/inbox",
    labelKey: "inbox",
    icon: MessagesCircle,
    colors: ICON_COLORS.inbox,
  },
  {
    href: "/contacts",
    labelKey: "contacts",
    icon: Contact,
    colors: ICON_COLORS.contacts,
  },
  {
    href: "/crm",
    label: "CRM Collections",
    icon: Database,
    colors: ICON_COLORS.context,
  },
  {
    href: "/integrations",
    label: "Integrations",
    icon: Blocks,
    colors: ICON_COLORS.settingsChannels,
  },
  {
    href: "/context",
    labelKey: "contextHub",
    icon: Layers,
    colors: ICON_COLORS.context,
  },
  {
    href: "/pipelines",
    labelKey: "pipelines",
    icon: GitBranch,
    colors: ICON_COLORS.pipelines,
  },
  {
    href: "/broadcasts",
    labelKey: "broadcasts",
    icon: Megaphone,
    colors: ICON_COLORS.broadcasts,
  },
];

// ======================================================
// EXPANDABLE NAVIGATION
// ======================================================

const expandableGroups: NavGroup[] = [
  {
    id: "automation",
    label: "Automation",
    icon: Workflow,
    colors: ICON_COLORS.automations,
    children: [
      {
        href: "/quick-replies",
        label: "Quick Replies",
        icon: Zap,
        colors: ICON_COLORS.settingsQuickReplies,
      },
      {
        href: "/flows",
        labelKey: "flows",
        icon: Workflow,
        colors: ICON_COLORS.flows,
        beta: true,
      },
    ],
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: Blocks,
    colors: ICON_COLORS.business,
    children: [
      {
        href: "/business",
        labelKey: "businessProfile",
        icon: Building2,
        colors: ICON_COLORS.business,
      },
      {
        href: "/agents",
        labelKey: "aiAgents",
        icon: Bot,
        colors: ICON_COLORS.agents,
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    colors: ICON_COLORS.settings,
    children: [
      {
        href: "/settings?tab=overview",
        label: "Overview",
        icon: LayoutGrid,
        colors: ICON_COLORS.settingsOverview,
      },
      {
        href: "/settings?tab=billing",
        label: "Plans & Billing",
        icon: CreditCard,
        colors: ICON_COLORS.settingsBilling,
      },
      {
        href: "/settings?tab=profile",
        label: "Your Profile",
        icon: User,
        colors: ICON_COLORS.settingsProfile,
      },
      {
        href: "/settings?tab=security",
        label: "Login & Security",
        icon: Shield,
        colors: ICON_COLORS.settingsSecurity,
      },
      {
        href: "/settings?tab=appearance",
        label: "Appearance",
        icon: Palette,
        colors: ICON_COLORS.settingsAppearance,
      },
      {
        href: "/settings?tab=channels",
        label: "Channels & Integrations",
        icon: Share2,
        colors: ICON_COLORS.settingsChannels,
      },
      {
        href: "/settings?tab=templates",
        label: "Templates",
        icon: FileText,
        colors: ICON_COLORS.settingsTemplates,
      },
      {
        href: "/settings?tab=inbox",
        label: "Inbox",
        icon: Inbox,
        colors: ICON_COLORS.settingsInbox,
      },
      {
        href: "/settings?tab=fields",
        label: "Fields & Tags",
        icon: Tags,
        colors: ICON_COLORS.settingsFields,
      },
      {
        href: "/settings?tab=deals",
        label: "Deals & Currency",
        icon: Coins,
        colors: ICON_COLORS.settingsDeals,
      },
      {
        href: "/settings?tab=email",
        label: "Email (Brevo / SMTP)",
        icon: Mail,
        colors: ICON_COLORS.settingsEmail,
      },
      {
        href: "/settings?tab=members",
        label: "Team Members",
        icon: UsersRound,
        colors: ICON_COLORS.settingsMembers,
      },
      {
        href: "/settings?tab=api",
        label: "API Keys",
        icon: KeyRound,
        colors: ICON_COLORS.settingsApi,
      },
    ],
  },
];

// ======================================================
// BOTTOM NAVIGATION
// ======================================================

const bottomNavItems: NavItem[] = [];

// ======================================================
// SIDEBAR PROPS
// ======================================================

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

// ======================================================
// SIDEBAR COMPONENT
// ======================================================

export function Sidebar({
  open = false,
  onClose,
}: SidebarProps) {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams?.get("tab");

  const {
    profile,
    profileLoading,
    account,
    accountRole,
    signOut,
    isSuperAdmin,
  } = useAuth();

  const totalUnread = useTotalUnread();
  const unreadNotifications = useUnreadNotifications();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Desktop collapse
  const [collapsed, setCollapsed] = useState(false);

  // Expandable navigation
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);

  // ====================================================
  // ACCOUNT
  // ====================================================

  const showAccountStrip =
    !profileLoading &&
    !!account?.name &&
    account.name !== profile?.full_name;

  // ====================================================
  // ACTIVE ROUTE
  // ====================================================

  const getEffectiveTab = (raw: string | null) => {
    if (raw === "tags" || raw === "custom-fields") return "fields";
    if (raw === "smtp") return "email";
    return raw || "overview";
  };

  const isActive = (href: string) => {
    const [route, query] = href.split("?");

    if (route === "/settings") {
      if (pathname !== "/settings") return false;
      const targetTab = new URLSearchParams(query || "").get("tab");
      if (!targetTab) {
        return !currentTab || currentTab === "overview";
      }
      return getEffectiveTab(currentTab) === targetTab;
    }

    return (
      pathname === route ||
      (route !== "/dashboard" &&
        pathname.startsWith(route + "/"))
    );
  };

  // ====================================================
  // AUTO EXPAND ACTIVE GROUP
  // ====================================================

  useEffect(() => {
    const activeGroups = expandableGroups
      .filter((group) =>
        group.children.some((item) => isActive(item.href))
      )
      .map((group) => group.id);

    if (activeGroups.length) {
      setExpandedGroups((previous) =>
        Array.from(new Set([...previous, ...activeGroups]))
      );
    }
  }, [pathname, currentTab]);

  // ====================================================
  // MOBILE DRAWER
  // ====================================================

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  // ====================================================
  // TOGGLE GROUP
  // ====================================================

  const toggleGroup = (id: string) => {
    setExpandedGroups((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // ====================================================
  // TRANSLATION
  // ====================================================

  const getLabel = (item: NavItem) => {
    if (item.labelKey && t.has(item.labelKey as any)) {
      return t(item.labelKey as any);
    }
    return item.label ?? (item.labelKey || "");
  };

  // ====================================================
  // NAVIGATION ITEM
  // ====================================================

  const renderNavItem = (item: NavItem) => {
    const active = isActive(item.href);
    const Icon = item.icon;

    const showUnreadDot =
      item.href === "/inbox" &&
      totalUnread > 0 &&
      !active;

    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={onClose}
          data-nav-active={active ? "true" : "false"}
          title={
            collapsed
              ? getLabel(item)
              : undefined
          }
          className={cn(
            "sidebar-nav-link",
            // Compact navigation row
            "group relative flex h-9 w-full items-center rounded-lg",
            "transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/50 dark:focus-visible:ring-zinc-500/50",

            collapsed
              ? "justify-center px-0"
              : "gap-2.5 px-2.5",

            active
              ? "bg-black/5 text-zinc-950  dark:bg-zinc-800/80 dark:text-zinc-50 "
              : "text-foreground/80 hover:bg-muted/70 hover:text-foreground"
          )}
        >
          {/* Clean icon */}
          <span className="relative flex size-5 shrink-0 items-center justify-center">
            <Icon
              size={16}
              strokeWidth={active ? 2.1 : 1.75}
              className={cn(
                "transition-colors",
                active
                  ? "text-zinc-950 dark:text-zinc-50"
                  : "text-muted-foreground group-hover:text-foreground"
              )}
            />

            {/* Collapsed inbox dot */}
            {collapsed && showUnreadDot && (
              <span className="absolute -right-1 -top-1 size-2 rounded-full border-2 border-card bg-foreground" />
            )}
          </span>

          {/* Label */}
          {!collapsed && (
            <span
              className={cn(
                "sidebar-nav-label min-w-0 flex-1 truncate text-[13.5px]",
                active
                  ? "font-semibold text-zinc-950 dark:text-zinc-50"
                  : "font-medium text-foreground/80 group-hover:text-foreground"
              )}
            >
              {getLabel(item)}
            </span>
          )}

          {/* Beta badge */}
          {!collapsed && item.beta && (
            <span
              className={cn(
                "rounded px-1.5 py-0.5 text-[9px] font-medium uppercase",
                active
                  ? "bg-zinc-200/80 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {t("beta")}
            </span>
          )}

          {/* Expanded inbox indicator */}
          {!collapsed && showUnreadDot && (
            <span
              aria-label={t("unreadConversations", {
                count: totalUnread,
              })}
              className="relative flex size-2 shrink-0"
            >
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-40" />
              <span className="relative size-2 rounded-full bg-primary" />
            </span>
          )}
        </Link>
      </li>
    );
  };

  // ====================================================
  // EXPANDABLE GROUP
  // ====================================================


  const renderNavGroup = (group: NavGroup) => {
    const Icon = group.icon;
    const isExpanded = expandedGroups.includes(group.id);

    const groupActive = group.children.some((item) =>
      isActive(item.href)
    );

    return (
      <li key={group.id}>
        {/* Parent navigation */}
        <button
          type="button"
          onClick={() => {
            if (collapsed) {
              setCollapsed(false);
              setExpandedGroups((prev) =>
                prev.includes(group.id)
                  ? prev
                  : [...prev, group.id]
              );
            } else {
              toggleGroup(group.id);
            }
          }}
          aria-expanded={isExpanded}
          title={collapsed ? group.label : undefined}
          className={cn(
            "group flex h-9 w-full items-center rounded-md",
            "transition-colors duration-150",
            "hover:bg-muted/60",
            collapsed
              ? "justify-center px-0"
              : "gap-2.5 px-2.5",
            groupActive && "bg-muted/70"
          )}
        >
          {/* Parent icon */}
          <span className="flex size-5 shrink-0 items-center justify-center">
            <Icon
              size={16}
              strokeWidth={groupActive ? 2 : 1.75}
              className={cn(
                "transition-colors",
                groupActive
                  ? "text-foreground"
                  : "text-foreground/90 group-hover:text-foreground"
              )}
            />
          </span>

          {!collapsed && (
            <>
              <span
                className={cn(
                  "min-w-0 flex-1 truncate text-left text-[13.5px] font-medium",
                  groupActive
                    ? "font-semibold text-foreground"
                    : "text-foreground/90 group-hover:text-foreground"
                )}
              >
                {group.label}
              </span>

              <ChevronDown
                size={15}
                strokeWidth={1.8}
                className={cn(
                  "shrink-0 text-foreground/80 transition-transform duration-200",
                  isExpanded && "rotate-180"
                )}
              />
            </>
          )}
        </button>

        {/* Submenu */}
        {!collapsed && (
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-200 ease-in-out",
              isExpanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <ul className="relative ml-[15px] mt-1.5 space-y-1 border-l border-border py-0.5 pl-3">
                {group.children.map((child) => {
                  const active = isActive(child.href);
                  const ChildIcon = child.icon;
  return (
    <>
      {/* Backdrop — only exists on mobile and only when open. Clicking
          it closes the drawer. Hidden from lg+ since the sidebar is
          part of the main flex row there. */}
      <button
        type="button"
        aria-label={t("closeMenu")}
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-30 bg-background/70 backdrop-blur-sm transition-opacity lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      />

      <aside
        className={cn(
          // Mobile: fixed drawer that slides in from the left.
          "fixed inset-y-0 left-0 z-40 flex h-full w-64 flex-col border-r border-border bg-card",
          "transition-transform duration-200 ease-out will-change-transform",
          open ? "translate-x-0" : "-translate-x-full",
          // Desktop: static, always visible — reset all the mobile framing.
          "lg:static lg:z-0 lg:w-60 lg:translate-x-0 lg:transition-none",
        )}
        aria-label={t("primaryNav")}
      >
        {/* Logo row. On mobile we put a close button here; on desktop the
            close button is hidden since the sidebar is always-visible. */}
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-4">
          <ParsonaLogo
            href="/dashboard"
            onClick={onClose}
            mode="light"
            logoSize={34}
            textSize={18}
            rounded="lg"
            text={t("title")}
            textClassName="!font-sans !font-bold tracking-[-0.03em] text-foreground !mt-0 !translate-y-0"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeMenu")}
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));

              const showUnreadDot =
                item.href === "/inbox" && totalUnread > 0 && !isActive;

              // Unlike the inbox dot, the notifications count stays visible
              // even while the page is active — it reflects unread state
              // (cleared by marking notifications read), not "currently
              // viewing this section".
              const showNotificationBadge =
                item.href === "/notifications" && unreadNotifications > 0;

                  return (
                    <li key={child.href} className="relative">
                      {/* Submenu item */}
                      <Link
                        href={child.href}
                        onClick={onClose}
                        data-active={active ? "true" : undefined}
                        className={cn(
                          "group/submenu relative flex h-8 w-full items-center",
                          "gap-2.5 rounded-md px-2.5",
                          "transition-colors duration-150",
                          active
                            ? "bg-zinc-100/90 text-zinc-950 ring-1 ring-zinc-200/90 dark:bg-zinc-800/80 dark:text-zinc-50 dark:ring-zinc-700/70"
                            : "text-foreground/80 hover:bg-muted/70 hover:text-foreground"
                        )}
                      >
                        {/* Clean icon */}
                        <span className="flex size-4 shrink-0 items-center justify-center">
                          <ChildIcon
                            size={15}
                            strokeWidth={active ? 2.1 : 1.75}
                            className={cn(
                              "transition-colors",
                              active
                                ? "text-zinc-950 dark:text-zinc-50"
                                : "text-muted-foreground group-hover/submenu:text-foreground"
                            )}
                          />
                        </span>

                        {/* Label */}
                        <span
                          className={cn(
                            "min-w-0 flex-1 truncate text-[13px]",
                            active
                              ? "font-semibold text-zinc-950 dark:text-zinc-50"
                              : "font-medium text-foreground/80 group-hover/submenu:text-foreground"
                          )}
                        >
                          {getLabel(child)}
                        </span>

                        {/* Beta badge */}
                        {child.beta && (
                          <span className="rounded bg-muted px-1 py-0.5 text-[9px] font-medium uppercase text-muted-foreground">
                            {t("beta")}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </li>
    );
  };


  // ====================================================
  // ACCOUNT ROLE
  // ====================================================

  const renderAccountRole = () => {
    if (!accountRole) return null;

    const meta = ROLE_CHIP[accountRole];
    const Icon = meta.icon;

    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5",
          "text-[9px] font-semibold uppercase tracking-wide",
          
        )}
      >
       
        {t(meta.labelKey as string)}
      </span>
    );
  };

  // ====================================================
  // SETTINGS ITEM
  // ====================================================

  const renderSettingsItem = (item: NavItem) => {
    const active = isActive(item.href);
    const Icon = item.icon;

    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={onClose}
          data-nav-active={active ? "true" : "false"}
          title={
            collapsed
              ? getLabel(item)
              : undefined
          }
          className={cn(
            "sidebar-nav-link",
            "group relative flex h-9 w-full items-center rounded-lg",
            "transition-colors duration-150",
            collapsed
              ? "justify-center px-0"
              : "gap-2.5 px-2",
            active
              ? "bg-zinc-100/90 text-zinc-950 ring-1 ring-zinc-200/90 dark:bg-zinc-800/80 dark:text-zinc-50 dark:ring-zinc-700/70"
              : "text-foreground hover:bg-muted/70"
          )}
        >
          <span
            className={cn(
              "flex size-[30px] shrink-0 items-center justify-center rounded-[8px]",
              item.colors.bg
            )}
          >
            <Icon
              size={17}
              strokeWidth={1.9}
              className={item.colors.icon}
            />
          </span>

          {!collapsed && (
            <span
              className={cn(
                "sidebar-nav-label text-[14px]",
                active
                  ? "font-semibold text-zinc-950 dark:text-zinc-50"
                  : "font-medium text-foreground"
              )}
            >
              {getLabel(item)}
            </span>
          )}
        </Link>
      </li>
    );
  };

  // ====================================================
  // MAIN RENDER
  // ====================================================

  return (
    <>
      {/* Mobile backdrop */}
      <button
        type="button"
        aria-label={t("closeMenu")}
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-30 bg-background/70 backdrop-blur-sm",
          "transition-opacity duration-200 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      />

      {/* Sidebar */}
      <aside
        aria-label={t("primaryNav")}
        data-collapsed={collapsed}
        className={cn(
          "fixed inset-y-0 left-0 z-40  flex h-dvh flex-col",
          "rounded-2xl",
          "transition-[width,transform] duration-200 ease-in-out",

          // Mobile drawer stays full width
          "w-[248px]",
          open
            ? "translate-x-0"
            : "-translate-x-full",

          // Desktop sizing
          "lg:static lg:z-0 lg:m-[2px] lg:h-[calc(100%-4px)] lg:translate-x-0",
          collapsed
            ? "lg:w-[72px]"
            : "lg:w-[248px]"
        )}
      >
        {/* ============================================
            BRAND HEADER
        ============================================ */}

        <div
          className={cn(
            "relative flex h-[56px] shrink-0 items-center border-b border-border",
            collapsed
              ? "justify-center px-2"
              : "justify-between px-3"
          )}
        >
          {/* Brand */}
          <Link
            href="/dashboard"
            onClick={onClose}
            title={collapsed ? "Parsona" : undefined}
            className="flex min-w-0 items-center gap-2"
          >
            <ParsonaLogoMark size={28} />

            {!collapsed && (
              <span className="truncate [font-family:var(--font-serif),Georgia,serif] text-[20px] leading-none font-normal tracking-[-0.02em] text-foreground">
                Parsona
              </span>
            )}
          </Link>

          <div className="flex shrink-0 items-center gap-1">
           

            {/* Desktop collapse toggle */}
            <button
              type="button"
              onClick={() =>
                setCollapsed((previous) => !previous)
              }
              aria-label={
                collapsed
                  ? "Expand sidebar"
                  : "Collapse sidebar"
              }
              aria-expanded={!collapsed}
              title={
                collapsed
                  ? "Expand sidebar"
                  : "Collapse sidebar"
              }
              className={cn(
                "hidden size-7 shrink-0 items-center justify-center",
                "rounded-md text-muted-foreground transition-colors",
                "hover:bg-muted hover:text-foreground",
                "focus-visible:outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-primary/40",
                "lg:flex",
                collapsed &&
                "absolute -right-3.5 top-9 z-50 border rounded-full cursor-pointer border-border bg-card shadow-sm"
              )}
            >
              {collapsed ? (
                <ChevronRight size={15} />
              ) : (
                <Menu size={15} />
              )}
            </button>

            {/* Mobile close */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t("closeMenu")}
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted lg:hidden"
            >
              <X size={17} />
            </button>
          </div>
        </div>

     

        <NotificationsSheet
          open={notificationsOpen}
          onOpenChange={setNotificationsOpen}
        />

        {/* ============================================
            MAIN NAVIGATION
        ============================================ */}

        <nav className="flex-1 overflow-x-hidden overflow-y-auto px-2 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="space-y-1.5">
            {/* Main navigation */}
            {mainNavItems.map(renderNavItem)}

            {/* Expandable groups */}
            <li className="pt-0.5">
              <ul className="space-y-1.5">
                {expandableGroups.map(renderNavGroup)}
              </ul>
            </li>
          </ul>

          {/* ==========================================
              SUPER ADMIN
          ========================================== */}

          {isSuperAdmin && (
            <div className="mt-3 border-t border-border pt-2">
              <Link
                href="/admin"
                onClick={onClose}
                title={collapsed ? "Super Admin" : undefined}
                className={cn(
                  "group flex h-9 items-center rounded-md border border-border/80",
                  "bg-muted/40 text-foreground transition-colors hover:bg-muted",
                  collapsed
                    ? "justify-center"
                    : "gap-2.5 px-2.5"
                )}
              >
                <span className="flex size-5 shrink-0 items-center justify-center text-muted-foreground group-hover:text-foreground">
                  <ShieldAlert size={16} strokeWidth={1.75} />
                </span>

                {!collapsed && (
                  <span className="text-[13px] font-medium">
                    Super Admin
                  </span>
                )}
              </Link>
            </div>
          )}
        </nav>

        {/* ============================================
            FLOW ASSIST CARD (IRIDESCENT ORB CALLOUT)
        ============================================ */}

        {!collapsed && (
          <div className="relative mx-2 mb-2 shrink-0 overflow-hidden rounded-[8px] border border-border bg-[#D5DCE4] p-3.5 text-[#0A0A0A] dark:bg-[#1a1c22] dark:text-[#FAFAFA]">
            <img
              src="/images/iridescent-orb.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-[55%] top-[60%] w-[140%] max-w-none -translate-y-1/2 rotate-[22deg] -scale-x-100 opacity-90 dark:opacity-55"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <Sparkles className="size-3.5 shrink-0" />
                <span>Flow Assist</span>
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-[#27272A] dark:text-[#D4D4D8]">
                {totalUnread > 0
                  ? `${totalUnread} conversation${totalUnread === 1 ? "" : "s"} waiting. Review replies?`
                  : "AI agents & automation flows are active."}
              </p>
              <Link
                href={totalUnread > 0 ? "/inbox?filter=waiting" : "/flows"}
                onClick={onClose}
                className="mt-2.5 inline-flex items-center justify-center rounded-[6px] bg-[#0A0A0A] px-3 py-1 text-[11px] font-medium text-white shadow-2xs transition-colors hover:bg-[#262626] dark:bg-[#FAFAFA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7]"
              >
                {totalUnread > 0 ? "Review list" : "Open flows"}
              </Link>
            </div>
          </div>
        )}

        {/* ============================================
            BOTTOM SETTINGS
        ============================================ */}

        {bottomNavItems.length > 0 && (
          <div className="shrink-0 border-t border-border px-2 py-2">
            <ul className="space-y-1.5">
              {bottomNavItems.map(renderSettingsItem)}
            </ul>
          </div>
        )}

        {/* ============================================
            ACCOUNT FOOTER
        ============================================ */}

        <div className="shrink-0 mb-2 bg-card rounded-md p-2">
          {showAccountStrip && account?.name && !collapsed && (
            <div className="mb-1.5 flex min-w-0 items-center justify-between gap-2 border-b border-border/60 px-1.5 pb-2">
              <div className="flex min-w-0 items-center gap-1.5">
                <UsersRound
                  size={13}
                  className="shrink-0 text-muted-foreground"
                />
                <span
                  className="truncate text-[11.5px] font-medium text-foreground"
                  title={account.name}
                >
                  {account.name}
                </span>
              </div>
              {renderAccountRole()}
            </div>
          )}

          {/* Profile dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              title={
                collapsed
                  ? profile?.full_name ?? t("defaultUser")
                  : undefined
              }
              className={cn(
                "group flex w-full items-center rounded-[6px] p-1.5",
                "transition-colors hover:bg-muted/70",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                "data-popup-open:bg-muted/70",
                collapsed
                  ? "justify-center"
                  : "gap-2.5"
              )}
            >
              <Avatar className="size-10 shrink-0 rounded-full">
                {profile?.avatar_url && (
                  <AvatarImage
                    src={profile.avatar_url}
                    alt={
                      profile.full_name ??
                      t("defaultAvatar")
                    }
                  />
                )}

                <AvatarFallback className="rounded-full bg-muted text-[11px] font-semibold text-foreground">
                  {profile?.full_name
                    ?.charAt(0)
                    ?.toUpperCase() ??
                    profile?.email
                      ?.charAt(0)
                      ?.toUpperCase() ??
                    "U"}
                </AvatarFallback>
              </Avatar>

              {!collapsed && (
                <span className="min-w-0 flex-1 text-left leading-tight">
                  <span className="block truncate text-xs font-medium text-foreground">
                    {profile?.full_name ??
                      t("defaultUser")}
                  </span>

                  <span className="block truncate text-[11px] text-muted-foreground mt-0.5">
                    {profile?.email ?? ""}
                  </span>
                </span>
              )}

              {!collapsed && (
                <ChevronDown className="size-3.5 shrink-0 text-muted-foreground transition-transform group-data-popup-open:rotate-180" />
              )}
            </DropdownMenuTrigger>

            {/* Profile dropdown menu */}
            <DropdownMenuContent
              align={collapsed ? "start" : "end"}
              side="top"
              sideOffset={6}
              className="min-w-56 bg-popover text-popover-foreground ring-border"
            >
              <DropdownMenuItem
                render={
                  <Link
                    href="/settings?tab=profile"
                    onClick={onClose}
                    className="text-popover-foreground"
                  />
                }
              >
                <User className="size-4" />
                {t("menuProfile")}
              </DropdownMenuItem>

              <DropdownMenuItem
                render={
                  <Link
                    href="/settings?tab=channels"
                    onClick={onClose}
                    className="text-popover-foreground"
                  />
                }
              >
                <Settings className="size-4" />
                {t("menuSettings")}
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-border" />

              <DropdownMenuItem
                onClick={signOut}
                className="text-destructive focus:bg-destructive/10 focus:text-destructive"
              >
                <LogOut className="size-4" />
                {t("menuSignOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </>
  );
}
