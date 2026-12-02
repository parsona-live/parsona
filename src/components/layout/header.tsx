"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { useUnreadNotifications } from "@/hooks/use-unread-notifications";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { CommandSearch } from "@/components/layout/command-search";
import { NotificationsSheet } from "@/components/notifications/notifications-sheet";
import {
  Bell,
  ChevronDown,
  CreditCard,
  KeyRound,
  LogOut,
  Menu,
  Palette,
  PlugZap,
  Shield,
  ShieldAlert,
  User,
  Users,
} from "lucide-react";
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
import { ChannelHealthStrip } from "@/components/dashboard/channel-health-strip";
import { cn } from "@/lib/utils";

interface HeaderProps {
  /** Wired to the shell's drawer state. Used only on mobile — the
   *  hamburger button is hidden on lg+. */
  onOpenSidebar?: () => void;
}

import { useTranslations } from "next-intl";

export function Header({ onOpenSidebar }: HeaderProps) {
  const t = useTranslations("Header");
  const { profile, account, accountRole, isSuperAdmin, signOut } = useAuth();
  const unreadCount = useUnreadNotifications();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const initial =
    profile?.full_name?.charAt(0)?.toUpperCase() ??
    profile?.email?.charAt(0)?.toUpperCase() ??
    "U";

  return (
    <header className="m-0 flex h-12 shrink-0 items-center justify-between gap-3 rounded-none border-b border-border/70 bg-card px-3 lg:mt-1.5 lg:mx-2 lg:rounded-xl lg:border lg:px-4">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {/* Hamburger — mobile only. */}
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label={t("openMenu")}
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <CommandSearch />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div className="hidden md:flex">
          <ChannelHealthStrip />
        </div>

        <span className="hidden h-4 w-px bg-border md:block" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setNotificationsOpen(true)}
          aria-label={t("notifications")}
          title={t("notifications")}
          aria-expanded={notificationsOpen}
          className={cn(
            "relative flex size-8 items-center justify-center rounded-full border border-border transition-colors",
            notificationsOpen
              ? "bg-muted text-foreground"
              : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <Bell className="size-3.5" />
          {unreadCount > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-semibold leading-none text-white ring-2 ring-card tabular-nums">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          ) : null}
        </button>

        <NotificationsSheet
          open={notificationsOpen}
          onOpenChange={setNotificationsOpen}
        />

        <ModeToggle className="size-8 rounded-full" />

        <DropdownMenu>
        <DropdownMenuTrigger
          className="flex h-8 items-center gap-2 rounded-full border border-border bg-card pl-1 pr-2.5 transition-colors hover:bg-muted focus:bg-muted focus:outline-none data-popup-open:bg-muted"
          aria-label={t("openAccountMenu")}
        >
          <Avatar className="size-6">
            {profile?.avatar_url ? (
              <AvatarImage
                src={profile.avatar_url}
                alt={profile.full_name ?? t("defaultAvatar")}
              />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
              {initial}
            </AvatarFallback>
          </Avatar>
          <span className="hidden text-xs font-medium text-foreground sm:inline">
            {profile?.full_name ?? t("defaultUser")}
          </span>
          <ChevronDown className="hidden size-3.5 text-muted-foreground sm:inline" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={8}
          className="min-w-64 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg"
        >
          {/* User + Workspace summary */}
          <div className="flex items-center gap-2.5 px-2 py-2">
            <Avatar className="size-9 shrink-0 border border-border">
              {profile?.avatar_url ? (
                <AvatarImage
                  src={profile.avatar_url}
                  alt={profile.full_name ?? t("defaultAvatar")}
                />
              ) : null}
              <AvatarFallback className="bg-muted text-xs font-semibold text-foreground">
                {initial}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5">
                <p className="truncate text-xs font-semibold text-foreground">
                  {profile?.full_name ?? t("defaultUser")}
                </p>
                {accountRole ? (
                  <span className="shrink-0 rounded-[4px] border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {accountRole}
                  </span>
                ) : null}
              </div>
              <p className="truncate text-[11px] text-muted-foreground">
                {profile?.email ?? ""}
              </p>
              {account?.name && account.name !== profile?.full_name ? (
                <p className="mt-0.5 truncate text-[10.5px] font-medium text-muted-foreground/80">
                  {account.name}
                </p>
              ) : null}
            </div>
          </div>

          <DropdownMenuSeparator className="my-1 bg-border" />

          <div className="px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground/75">
            Account
          </div>
          <DropdownMenuItem
            render={
              <Link
                href="/settings?tab=profile"
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
              />
            }
          >
            <User className="size-3.5 text-muted-foreground" />
            {t("menuProfile")}
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <Link
                href="/settings?tab=appearance"
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
              />
            }
          >
            <Palette className="size-3.5 text-muted-foreground" />
            Appearance &amp; Theme
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <Link
                href="/settings?tab=security"
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
              />
            }
          >
            <Shield className="size-3.5 text-muted-foreground" />
            Security
          </DropdownMenuItem>

          <DropdownMenuSeparator className="my-1 bg-border" />

          <div className="px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground/75">
            Workspace
          </div>
          <DropdownMenuItem
            render={
              <Link
                href="/settings?tab=channels"
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
              />
            }
          >
            <PlugZap className="size-3.5 text-muted-foreground" />
            Channels &amp; Integrations
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <Link
                href="/settings?tab=members"
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
              />
            }
          >
            <Users className="size-3.5 text-muted-foreground" />
            Team Members
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <Link
                href="/settings?tab=api-keys"
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
              />
            }
          >
            <KeyRound className="size-3.5 text-muted-foreground" />
            API Keys
          </DropdownMenuItem>
          <DropdownMenuItem
            render={
              <Link
                href="/settings?tab=billing"
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
              />
            }
          >
            <CreditCard className="size-3.5 text-muted-foreground" />
            Billing &amp; Plan
          </DropdownMenuItem>

          {isSuperAdmin ? (
            <DropdownMenuItem
              render={
                <Link
                  href="/admin"
                  className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-popover-foreground focus:bg-accent focus:text-accent-foreground"
                />
              }
            >
              <ShieldAlert className="size-3.5 text-muted-foreground" />
              Super Admin
            </DropdownMenuItem>
          ) : null}

          <DropdownMenuSeparator className="my-1 bg-border" />

          <DropdownMenuItem
            onClick={signOut}
            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs font-medium text-destructive focus:bg-destructive/10 focus:text-destructive"
          >
            <LogOut className="size-3.5" />
            {t("menuSignOut")}
          </DropdownMenuItem>
        </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
