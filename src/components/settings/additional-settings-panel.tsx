'use client';

import { SettingsPanelHead } from './settings-panel-head';
import { InboxSettings } from './inbox-settings';
import { FieldsAndTagsPanel } from './fields-and-tags-panel';
import { DealsSettings } from './deals-settings';

export function AdditionalSettingsPanel() {
  return (
    <section className="space-y-4 sm:space-y-5 animate-in fade-in-50 duration-200">
      <SettingsPanelHead
        title="Additional Settings"
        description="Configure inbox behavior, contact fields & tags, and deal currency."
      />

      <div className="space-y-4 sm:space-y-5 [&>section]:space-y-3 [&>section>div:first-child]:mb-2 [&>section>div:first-child]:pb-2">
        <InboxSettings />
        <FieldsAndTagsPanel />
        <DealsSettings />
      </div>
    </section>
  );
}
