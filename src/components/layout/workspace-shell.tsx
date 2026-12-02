'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { ChevronRight, PanelLeftClose, PanelLeftOpen, X, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface WorkspaceNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
  active?: boolean;
  onClick: () => void;
}

export interface WorkspaceNavSection {
  title?: string;
  items: WorkspaceNavItem[];
}

export interface WorkspaceBreadcrumb {
  label: string;
  onClick?: () => void;
}

interface WorkspaceShellProps {
  sidebarTitle?: string;
  sections: WorkspaceNavSection[];
  sidebarExtra?: ReactNode;
  breadcrumbs?: WorkspaceBreadcrumb[];
  title?: string;
  subtitle?: string;
  headerActions?: ReactNode;
  sidebarFooter?: ReactNode;
  noPadding?: boolean;
  children: ReactNode;
}

/**
 * Secondary inner-dashboard workspace layout:
 * - Solid bg-card collapsible secondary sidebar with page title & grouped sections
 * - Solid bg-card top breadcrumb + compact title + action bar
 * - Main scrollable bg-background content area
 */
export function WorkspaceShell({
  sidebarTitle,
  sections,
  sidebarExtra,
  sidebarFooter,
  noPadding = false,
  children,
}: WorkspaceShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeItem = sections
    .flatMap((sec) => sec.items)
    .find((item) => item.active);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const renderVerticalNav = (isMobile: boolean) => {
    const isCollapsed = !isMobile && collapsed;
    return (
      <div className="flex flex-1 flex-col justify-between overflow-y-auto py-3">
        <div className="space-y-4">
          {sections.map((section, sIdx) => (
            <div key={section.title || sIdx} className="space-y-1">
              {section.title && !isCollapsed && (
                <div className="px-3.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/75">
                  {section.title}
                </div>
              )}
              <div className="space-y-0.5 px-2">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.onClick();
                        if (isMobile) setMobileOpen(false);
                      }}
                      title={isCollapsed ? item.label : undefined}
                      className={cn(
                        'w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 md:py-1.5 text-[13px] transition-colors text-left',
                        item.active
                          ? 'bg-accent text-foreground font-semibold'
                          : 'text-foreground/90 hover:bg-muted/70 hover:text-foreground',
                        isCollapsed && 'justify-center px-0',
                      )}
                    >
                      <Icon
                        className={cn(
                          'h-4 w-4 shrink-0',
                          item.active ? 'text-foreground' : 'text-foreground/80',
                        )}
                      />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge !== undefined && (
                            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground tabular-nums">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {!isCollapsed && sidebarExtra && (
            <div className="px-3 pt-2 border-t border-border/70">{sidebarExtra}</div>
          )}
        </div>

        {!isCollapsed && sidebarFooter && (
          <div className="pt-3 border-t border-border px-2.5">
            {sidebarFooter}
          </div>
        )}
      </div>
    );
  };

  const ActiveIcon = activeItem?.icon;

  return (
    <div className="-m-2.5 sm:-m-4 lg:-m-6 min-w-0 overflow-x-hidden flex min-h-[calc(100dvh-3rem)] lg:min-h-[calc(100vh-5rem)] flex-col md:flex-row bg-card text-foreground">
      {/* Mobile Workspace Bar — opens full vertical sidebar drawer */}
      <div className="flex md:hidden items-center justify-between gap-2 border-b border-border bg-card px-2.5 py-2 shrink-0">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-lg border border-border bg-muted/40 px-2.5 py-1.5 text-left transition-colors hover:bg-muted/70"
        >
          <span className="flex min-w-0 items-center gap-2">
            <PanelLeftOpen className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground shrink-0">
              {sidebarTitle || 'Workspace'}
            </span>
            {activeItem && (
              <>
                <span className="text-muted-foreground/50">/</span>
                {ActiveIcon && <ActiveIcon className="h-3.5 w-3.5 shrink-0 text-foreground" />}
                <span className="truncate text-xs font-semibold text-foreground">
                  {activeItem.label}
                </span>
              </>
            )}
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </button>
      </div>

      {/* Mobile Secondary Sidebar Backdrop */}
      <button
        type="button"
        aria-label="Close workspace navigation"
        onClick={() => setMobileOpen(false)}
        className={cn(
          'fixed inset-0 z-40 bg-background/70 backdrop-blur-sm transition-opacity duration-200 md:hidden',
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      {/* Mobile Secondary Sidebar Drawer */}
      <aside
        aria-label={sidebarTitle || 'Workspace navigation'}
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex h-dvh w-64 flex-col border-r border-border bg-card shadow-xl transition-transform duration-200 ease-in-out md:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-3.5 gap-2">
          <span className="text-sm font-semibold tracking-tight text-foreground truncate">
            {sidebarTitle || 'Workspace'}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close workspace navigation"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted/70 hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {renderVerticalNav(true)}
      </aside>

      {/* Desktop Secondary Left Sidebar — solid bg-card matching main Sidebar */}
      <aside
        className={cn(
          'hidden md:flex border-r border-border bg-card flex-col shrink-0 transition-[width] duration-200',
          collapsed ? 'md:w-12' : 'md:w-60',
        )}
      >
        {/* Top Page Name + Collapse Header inside Secondary Sidebar — exact h-14 matching Workspace Header */}
        <div
          className={cn(
            'flex h-14 shrink-0 items-center justify-between border-b border-border px-3.5 gap-2',
            collapsed && 'justify-center px-0',
          )}
        >
          {!collapsed && (
            <span className="text-sm font-semibold tracking-tight text-foreground truncate">
              {sidebarTitle || 'Workspace'}
            </span>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted/70 hover:text-foreground transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {renderVerticalNav(false)}
      </aside>

      {/* Main Workspace Area — subtle architectural surface matching bg-card shell */}
      <div className="flex-1 flex flex-col min-w-0 bg-zinc-50/70 dark:bg-zinc-950/35">
        <div className={cn('flex-1 min-w-0', noPadding ? 'flex flex-col' : 'p-2.5 sm:p-4 lg:p-5 space-y-3 sm:space-y-4 overflow-x-hidden')}>
          {children}
        </div>
      </div>
    </div>
  );
}
