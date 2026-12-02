"use client";

/**
 * Per-node configuration form, dispatched by node_type.
 *
 * One component, ten branches. Each branch renders the inputs that
 * map onto the node's `config` JSONB shape (text + buttons for
 * send_buttons, prompt + var_key for collect_input, etc.) and forwards
 * edits up via `onUpdateConfig`.
 *
 * Why this lives in src/components/flows/forms/ instead of next to
 * the list editor: PR 2 (canvas editing) needs to mount the same
 * form in a side panel when a user clicks a node on the canvas.
 * Keeping the per-node forms here means there's exactly one place
 * where each form's behaviour and validation lives — drift between
 * "what the list editor shows" and "what the canvas side panel
 * shows" becomes impossible.
 *
 * `showAdvanced` is the disclosure that surfaces internal
 * identifiers (node_key, button reply_id, list row reply_id) — owned
 * by the host (NodeCard / SideSheet) so the toggle is rendered
 * outside this form alongside whatever delete/cancel buttons that
 * host wants. The form just reads the boolean and conditionally
 * renders the advanced rows.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Image as ImageIcon,
  Loader2,
  Paperclip,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { uploadAccountMedia, MEDIA_MAX_BYTES } from "@/lib/storage/upload-media";
import { slugify, type BuilderNode } from "../shared";
import { NextNodeRow, NodeKeySelect, TextRow, HeaderMediaSelector, PromptOrTextInput } from "./fields";
import { TranslationsSection } from "./translations-section";
import {
  AiResponseForm,
  AiMessageForm,
  AiExtractForm,
  AiDecisionForm,
  AiSummarizeForm,
  SendEmailForm,
  TriggerNodeForm,
  DelayForm,
  WebhookForm,
  UpdateContactForm,
  WhatsAppPaymentForm,
  CreateDealForm,
  AgentHandoverForm,
  WhatsAppFormForm,
  CatalogForm,
  BookAppointmentForm,
  AddToGroupForm,
  RemoveFromGroupForm,
  TriggerFlowForm,
} from "./action-node-forms";
import { CrmFetchForm, CrmMutateForm } from "./crm-node-forms";
import { NotifyMemberForm } from "./notify-member-form";
import { IntegrationActionForm } from "./integration-action-form";

interface NodeConfigFormProps {
  node: BuilderNode;
  allNodes: BuilderNode[];
  showAdvanced: boolean;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
}

export function NodeConfigForm({
  node,
  allNodes,
  showAdvanced,
  onUpdateConfig,
}: NodeConfigFormProps) {
  const t = useTranslations("Flows.builder.form");
  const cfg = node.config;
  switch (node.node_type) {
    case "start":
      return (
        <NextNodeRow
          value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
          allNodes={allNodes}
          currentKey={node.node_key}
          onChange={(v) => onUpdateConfig({ next_node_key: v })}
          label={t("advancesTo")}
        />
      );

    case "send_message": {
      const msgCfg = cfg as {
        header_type?: "none" | "text" | "image" | "video" | "document";
        header_text?: string;
        header_media_url?: string;
        header_filename?: string;
        text?: string;
        next_node_key?: string;
      };
      return (
        <div className="space-y-3">
          <HeaderMediaSelector
            headerType={msgCfg.header_type}
            headerText={msgCfg.header_text}
            headerMediaUrl={msgCfg.header_media_url}
            headerFilename={msgCfg.header_filename}
            onChange={(patch) => onUpdateConfig(patch)}
          />
          <PromptOrTextInput
            mode={((cfg as any).text_mode as "static" | "prompt") || "static"}
            text={(cfg as { text?: string }).text ?? ""}
            prompt={(cfg as any).prompt ?? ""}
            fallbackText={(cfg as any).fallback_text ?? ""}
            label={t("textToCustomer")}
            allNodes={allNodes}
            onChange={(patch) => onUpdateConfig({ ...patch, translations: undefined })}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
          <NextNodeRow
            value={msgCfg.next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );
    }

    case "send_buttons":
      return (
        <div className="space-y-3">
          <SendButtonsForm
            cfg={cfg as SendButtonsCfg}
            allNodes={allNodes}
            currentKey={node.node_key}
            onUpdateConfig={onUpdateConfig}
            showAdvanced={showAdvanced}
            t={t}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "send_list":
      return (
        <div className="space-y-3">
          <SendListForm
            cfg={cfg as SendListCfg}
            allNodes={allNodes}
            currentKey={node.node_key}
            onUpdateConfig={onUpdateConfig}
            showAdvanced={showAdvanced}
            t={t}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "send_media":
      return (
        <div className="space-y-3">
          <SendMediaForm
            cfg={cfg as SendMediaCfg}
            allNodes={allNodes}
            currentKey={node.node_key}
            onUpdateConfig={onUpdateConfig}
            t={t}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "send_carousel":
      return (
        <div className="space-y-3">
          <SendCarouselForm
            cfg={cfg as SendCarouselCfg}
            allNodes={allNodes}
            currentKey={node.node_key}
            onUpdateConfig={onUpdateConfig}
            showAdvanced={showAdvanced}
            t={t}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "send_location":
      return (
        <SendLocationForm
          cfg={cfg as SendLocationCfg}
          allNodes={allNodes}
          currentKey={node.node_key}
          onUpdateConfig={onUpdateConfig}
          t={t}
        />
      );

    case "send_contact":
      return (
        <SendContactForm
          cfg={cfg as SendContactCfg}
          allNodes={allNodes}
          currentKey={node.node_key}
          onUpdateConfig={onUpdateConfig}
          t={t}
        />
      );

    case "request_address":
      return (
        <div className="space-y-3">
          <RequestAddressForm
            cfg={cfg as RequestAddressCfg}
            allNodes={allNodes}
            currentKey={node.node_key}
            onUpdateConfig={onUpdateConfig}
            t={t}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "collect_input":
      return (
        <div className="space-y-3">
          <CollectInputForm
            cfg={cfg as Record<string, unknown>}
            allNodes={allNodes}
            currentNodeKey={node.node_key}
            onUpdateConfig={onUpdateConfig}
            t={t}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "condition":
      return (
        <ConditionForm
          cfg={cfg as ConditionCfg}
          allNodes={allNodes}
          currentKey={node.node_key}
          onUpdateConfig={onUpdateConfig}
          t={t}
        />
      );

    case "set_tag":
      return (
        <SetTagForm
          cfg={cfg as SetTagCfg}
          allNodes={allNodes}
          currentKey={node.node_key}
          onUpdateConfig={onUpdateConfig}
          t={t}
        />
      );

    case "handoff":
    case "agent_handover":
      return (
        <div className="space-y-3">
          <AgentHandoverForm
            config={cfg as Record<string, unknown>}
            onChange={onUpdateConfig}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "trigger_flow":
      return (
        <TriggerFlowForm
          config={cfg as Record<string, unknown>}
          onChange={onUpdateConfig}
        />
      );

    case "trigger":
      return (
        <div className="space-y-4">
          <TriggerNodeForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "ai_response":
      return (
        <div className="space-y-4">
          <AiResponseForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "ai_message":
      return (
        <div className="space-y-4">
          <AiMessageForm config={cfg} onChange={onUpdateConfig} />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 pt-2 border-t border-border">
            <NextNodeRow
              value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
              allNodes={allNodes}
              currentKey={node.node_key}
              onChange={(v) => onUpdateConfig({ next_node_key: v })}
              label="On Success Advance To"
            />
            <NextNodeRow
              value={(cfg as { fallback_node_key?: string }).fallback_node_key ?? ""}
              allNodes={allNodes}
              currentKey={node.node_key}
              onChange={(v) => onUpdateConfig({ fallback_node_key: v })}
              label="On Fallback / Error"
            />
          </div>
        </div>
      );

    case "ai_extract":
      return (
        <div className="space-y-4">
          <AiExtractForm config={cfg} onChange={onUpdateConfig} />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 pt-2 border-t border-border">
            <NextNodeRow
              value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
              allNodes={allNodes}
              currentKey={node.node_key}
              onChange={(v) => onUpdateConfig({ next_node_key: v })}
              label="All Required Fields Extracted"
            />
            <NextNodeRow
              value={(cfg as { missing_fields_node_key?: string }).missing_fields_node_key ?? ""}
              allNodes={allNodes}
              currentKey={node.node_key}
              onChange={(v) => onUpdateConfig({ missing_fields_node_key: v })}
              label="Missing Required Fields"
            />
          </div>
        </div>
      );

    case "ai_decision":
      return (
        <div className="space-y-4">
          <AiDecisionForm
            config={cfg}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={onUpdateConfig}
          />
          <div className="pt-2 border-t border-border">
            <NextNodeRow
              value={(cfg as { fallback_node_key?: string }).fallback_node_key ?? ""}
              allNodes={allNodes}
              currentKey={node.node_key}
              onChange={(v) => onUpdateConfig({ fallback_node_key: v })}
              label="Fallback / Ambiguous Advance To"
            />
          </div>
        </div>
      );

    case "ai_summarize":
      return (
        <div className="space-y-4">
          <AiSummarizeForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label="Advances To"
          />
        </div>
      );

    case "send_email":
      return (
        <div className="space-y-4">
          <SendEmailForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "delay":
      return (
        <div className="space-y-4">
          <DelayForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "webhook":
    case "http_fetch":
      return (
        <div className="space-y-4">
          <WebhookForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "update_contact":
      return (
        <div className="space-y-4">
          <UpdateContactForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "assign_label":
      return (
        <SetTagForm
          cfg={cfg as SetTagCfg}
          allNodes={allNodes}
          currentKey={node.node_key}
          onUpdateConfig={onUpdateConfig}
          t={t}
        />
      );

    case "whatsapp_payment":
      return (
        <div className="space-y-4">
          <WhatsAppPaymentForm
            config={cfg}
            onChange={onUpdateConfig}
            allNodes={allNodes}
            currentKey={node.node_key}
          />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label="Default Next Step"
          />
        </div>
      );

    case "create_deal":
      return (
        <div className="space-y-4">
          <CreateDealForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "crm_fetch":
      return (
        <div className="space-y-4">
          <CrmFetchForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label="Next Step (Always / Fallback)"
          />
          <NextNodeRow
            value={(cfg as { found_next?: string }).found_next ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ found_next: v })}
            label="When Found (Optional)"
          />
          <NextNodeRow
            value={(cfg as { not_found_next?: string }).not_found_next ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ not_found_next: v })}
            label="When Not Found (Optional)"
          />
        </div>
      );

    case "crm_mutate":
      return (
        <div className="space-y-4">
          <CrmMutateForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label="On Success"
          />
          <NextNodeRow
            value={(cfg as { failure_next?: string }).failure_next ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ failure_next: v })}
            label="On Failure (Optional)"
          />
        </div>
      );

    case "notify_member":
      return (
        <div className="space-y-4">
          <NotifyMemberForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label="On Success"
          />
          <NextNodeRow
            value={(cfg as { failure_next?: string }).failure_next ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ failure_next: v })}
            label="On Failure (Optional)"
          />
        </div>
      );

    case "integration_action":
      return (
        <div className="space-y-4">
          <IntegrationActionForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label="On Success"
          />
          <NextNodeRow
            value={(cfg as { failure_next?: string }).failure_next ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ failure_next: v })}
            label="On Failure (Optional)"
          />
        </div>
      );

    case "input_flow":
      return (
        <div className="space-y-3">
          <CollectInputForm
            cfg={cfg as Record<string, unknown>}
            allNodes={allNodes}
            currentNodeKey={node.node_key}
            onUpdateConfig={onUpdateConfig}
            t={t}
          />
          <TranslationsSection node={node} onUpdateConfig={onUpdateConfig} />
        </div>
      );

    case "whatsapp_form":
      return (
        <div className="space-y-4">
          <WhatsAppFormForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "catalog":
      return (
        <div className="space-y-4">
          <CatalogForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "book_appointment":
      return (
        <div className="space-y-4">
          <BookAppointmentForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "add_to_group":
      return (
        <div className="space-y-4">
          <AddToGroupForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "remove_from_group":
      return (
        <div className="space-y-4">
          <RemoveFromGroupForm config={cfg} onChange={onUpdateConfig} />
          <NextNodeRow
            value={(cfg as { next_node_key?: string }).next_node_key ?? ""}
            allNodes={allNodes}
            currentKey={node.node_key}
            onChange={(v) => onUpdateConfig({ next_node_key: v })}
            label={t("advancesTo")}
          />
        </div>
      );

    case "close_conversation":
      return (
        <p className="text-xs text-muted-foreground">
          Resolves and closes this conversation when reached.
        </p>
      );

    case "end":
      return (
        <p className="text-xs text-muted-foreground">
          {t("endNodeHelp")}
        </p>
      );
  }
}

// ============================================================
// collect_input / input_flow
// ============================================================

function CollectInputForm({
  cfg,
  allNodes,
  currentNodeKey,
  onUpdateConfig,
  t,
}: {
  cfg: {
    prompt_text?: string;
    text?: string;
    var_key?: string;
    variable_name?: string;
    validation?: string;
    input_type?: string;
    regex?: string;
    invalid_message?: string;
    validation_error_message?: string;
    allow_interruption?: boolean;
    skip_if_known?: boolean;
    context_behavior?: "skip_if_known" | "ask_always" | "confirm_if_known";
    next_node_key?: string;
  };
  allNodes: BuilderNode[];
  currentNodeKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  const promptText = cfg.prompt_text ?? cfg.text ?? (cfg as any).prompt ?? "";
  const varKey = cfg.var_key ?? cfg.variable_name ?? "";
  const validation = cfg.validation || cfg.input_type || "any";
  const allowInterruption = cfg.allow_interruption !== false; // default true
  const contextBehavior: "skip_if_known" | "ask_always" | "confirm_if_known" =
    cfg.context_behavior ?? (cfg.skip_if_known === false ? "ask_always" : "skip_if_known");

  return (
    <div className="space-y-4">
      <PromptOrTextInput
        mode={((cfg as any).text_mode as "static" | "prompt") || "static"}
        text={promptText}
        prompt={(cfg as any).prompt ?? ""}
        fallbackText={(cfg as any).fallback_text ?? ""}
        label={t("promptToCustomer")}
        allNodes={allNodes}
        onChange={(patch) =>
          onUpdateConfig({
            text_mode: patch.text_mode,
            prompt_text: patch.text ?? promptText,
            text: patch.text ?? promptText,
            prompt: patch.prompt,
            fallback_text: patch.fallback_text,
          })
        }
      />
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
          {t("varKeyLabel")}
        </label>
        <Input
          value={varKey}
          onChange={(e) => {
            const val = e.target.value.replace(/[^a-zA-Z0-9_]/g, "");
            onUpdateConfig({
              var_key: val,
              variable_name: val,
            });
          }}
          placeholder={t("varKeyPlaceholder")}
          className="bg-muted font-mono text-xs"
        />
        <p className="mt-1 text-[10px] text-muted-foreground">
          {t("varKeyHelp")}{" "}
          <code className="rounded bg-muted px-1">
            {"{{vars."}
            {varKey || "input"}
            {"}}"}
          </code>
          .
        </p>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
          If Already Known in Contact Profile
        </label>
        <Select
          value={contextBehavior}
          onValueChange={(val) => {
            if (!val) return;
            onUpdateConfig({
              context_behavior: val,
              skip_if_known: val === "skip_if_known",
            });
          }}
        >
          <SelectTrigger className="w-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="skip_if_known">Skip step (auto-fill from profile)</SelectItem>
            <SelectItem value="confirm_if_known">Confirm saved value with customer</SelectItem>
            <SelectItem value="ask_always">Always ask customer</SelectItem>
          </SelectContent>
        </Select>
        <p className="mt-1 text-[10px] text-muted-foreground">
          Controls whether this question is skipped, confirmed, or always asked when{" "}
          <code className="rounded bg-muted px-1">{varKey || "field"}</code> is already saved.
        </p>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
          Expected Input Type
        </label>
        <Select
          value={validation}
          onValueChange={(val) => onUpdateConfig({ validation: val })}
        >
          <SelectTrigger className="w-full text-xs">
            <SelectValue placeholder="Select input validation" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Text (Any)</SelectItem>
            <SelectItem value="name">Person Name</SelectItem>
            <SelectItem value="email">Email Address</SelectItem>
            <SelectItem value="phone">Phone Number</SelectItem>
            <SelectItem value="number">Number</SelectItem>
            <SelectItem value="regex">Custom Regex</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {validation === "regex" && (
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Custom Regex Pattern
          </label>
          <Input
            value={cfg.regex ?? ""}
            onChange={(e) => onUpdateConfig({ regex: e.target.value })}
            placeholder="e.g. ^[A-Z]{3}-\d{4}$"
            className="font-mono text-xs"
          />
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
          Custom Invalid Input Message (Optional)
        </label>
        <Input
          value={cfg.invalid_message ?? ""}
          onChange={(e) => onUpdateConfig({ invalid_message: e.target.value })}
          placeholder="e.g. I couldn't identify a valid email. Please try again."
          className="text-xs"
        />
        <p className="mt-1 text-[10px] text-muted-foreground">
          Sent when the user response cannot be understood or fails validation.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border p-3 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="space-y-0.5 pr-2">
          <label className="text-xs font-medium text-slate-800 dark:text-slate-200">
            Allow AI Interruption
          </label>
          <p className="text-[11px] text-muted-foreground">
            Pause flow and answer customer questions using the AI knowledge base.
          </p>
        </div>
        <Switch
          checked={allowInterruption}
          onCheckedChange={(checked) => onUpdateConfig({ allow_interruption: checked })}
        />
      </div>

      <NextNodeRow
        value={cfg.next_node_key ?? ""}
        allNodes={allNodes}
        currentKey={currentNodeKey}
        onChange={(v) => onUpdateConfig({ next_node_key: v })}
        label={t("advanceAfterCapture")}
      />
    </div>
  );
}

// ============================================================
// send_buttons
// ============================================================

interface SendButtonsCfg {
  text?: string;
  header_text?: string;
  header_type?: 'none' | 'text' | 'image' | 'video' | 'document';
  header_media_url?: string;
  header_filename?: string;
  footer_text?: string;
  buttons?: Array<{ reply_id: string; title: string; next_node_key: string }>;
}

function SendButtonsForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  showAdvanced,
  t,
}: {
  cfg: SendButtonsCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  showAdvanced: boolean;
  t: ReturnType<typeof useTranslations>;
}) {
  const buttons = cfg.buttons ?? [];
  const updateButton = (
    idx: number,
    patch: Partial<NonNullable<SendButtonsCfg["buttons"]>[number]>,
  ) => {
    onUpdateConfig({
      buttons: buttons.map((b, i) => (i === idx ? { ...b, ...patch } : b)),
    });
  };
  const addButton = () =>
    onUpdateConfig({
      buttons: [
        ...buttons,
        {
          reply_id: `btn_${buttons.length + 1}`,
          title: t("defaultOptionTitle"),
          next_node_key: "",
        },
      ],
    });
  const removeButton = (idx: number) =>
    onUpdateConfig({ buttons: buttons.filter((_, i) => i !== idx) });

  return (
    <div className="space-y-3">
      <HeaderMediaSelector
        headerType={cfg.header_type || (cfg.header_text ? "text" : "none")}
        headerText={cfg.header_text}
        headerMediaUrl={cfg.header_media_url}
        headerFilename={cfg.header_filename}
        onChange={(patch) => onUpdateConfig(patch)}
      />
      <PromptOrTextInput
        mode={((cfg as any).text_mode as "static" | "prompt") || "static"}
        text={cfg.text ?? ""}
        prompt={(cfg as any).prompt ?? ""}
        fallbackText={(cfg as any).fallback_text ?? ""}
        label={t("bodyText")}
        allNodes={allNodes}
        onChange={(patch) => onUpdateConfig(patch)}
      />
      <TextRow
        label={t("footerText")}
        value={cfg.footer_text ?? ""}
        onChange={(v) => onUpdateConfig({ footer_text: v })}
      />
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-xs text-muted-foreground">
            {t("buttonsHelp")}
          </label>
        </div>
        <div className="flex flex-col gap-3">
          {buttons.map((b, i) => (
            <div
              key={i}
              className={cn(
                "grid grid-cols-1 gap-2 rounded-md border border-border bg-muted/40 p-3",
                showAdvanced
                  ? "md:grid-cols-[1fr_2fr_2fr_auto]"
                  : "md:grid-cols-[2fr_2fr_auto]",
              )}
            >
              {showAdvanced && (
                <Input
                  value={b.reply_id}
                  onChange={(e) =>
                    updateButton(i, {
                      reply_id: slugify(e.target.value, `btn_${i + 1}`),
                    })
                  }
                  placeholder="reply_id"
                  className="bg-muted font-mono text-xs"
                />
              )}
              <Input
                value={b.title}
                onChange={(e) => updateButton(i, { title: e.target.value })}
                placeholder={t("optionTitlePlaceholder")}
                className="bg-muted"
                maxLength={20}
              />
              <NodeKeySelect
                value={b.next_node_key || null}
                nodes={allNodes}
                excludeKey={currentKey}
                onChange={(v) => updateButton(i, { next_node_key: v ?? "" })}
                placeholder={t("nextNodePlaceholder")}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeButton(i)}
                className="text-red-400 hover:bg-red-500/10 hover:text-red-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
        {buttons.length < 3 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={addButton}
            className="mt-2"
          >
            <Plus className="h-3.5 w-3.5" />
            {t("addButton")}
          </Button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// send_list
// ============================================================

interface SendListCfg {
  text?: string;
  button_label?: string;
  header_text?: string;
  header_type?: 'none' | 'text' | 'image' | 'video' | 'document';
  header_media_url?: string;
  header_filename?: string;
  footer_text?: string;
  sections?: Array<{
    title?: string;
    rows: Array<{
      reply_id: string;
      title: string;
      description?: string;
      next_node_key: string;
    }>;
  }>;
}

function SendListForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  showAdvanced,
  t,
}: {
  cfg: SendListCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  showAdvanced: boolean;
  t: ReturnType<typeof useTranslations>;
}) {
  const sections = cfg.sections ?? [];
  const totalRows = sections.reduce((sum, s) => sum + s.rows.length, 0);

  const updateSection = (
    sIdx: number,
    patch: Partial<NonNullable<SendListCfg["sections"]>[number]>,
  ) => {
    onUpdateConfig({
      sections: sections.map((s, i) =>
        i === sIdx ? { ...s, ...patch } : s,
      ),
    });
  };
  const addSection = () =>
    onUpdateConfig({
      sections: [
        ...sections,
        {
          title: "",
          rows: [
            {
              reply_id: `row_${totalRows + 1}`,
              title: t("optionN", { n: totalRows + 1 }),
              next_node_key: "",
            },
          ],
        },
      ],
    });
  const removeSection = (sIdx: number) =>
    onUpdateConfig({ sections: sections.filter((_, i) => i !== sIdx) });
  const updateRow = (
    sIdx: number,
    rIdx: number,
    patch: Partial<
      NonNullable<SendListCfg["sections"]>[number]["rows"][number]
    >,
  ) => {
    onUpdateConfig({
      sections: sections.map((s, i) =>
        i === sIdx
          ? {
              ...s,
              rows: s.rows.map((r, j) => (j === rIdx ? { ...r, ...patch } : r)),
            }
          : s,
      ),
    });
  };
  const addRow = (sIdx: number) =>
    onUpdateConfig({
      sections: sections.map((s, i) =>
        i === sIdx
          ? {
              ...s,
              rows: [
                ...s.rows,
                {
                  reply_id: `row_${totalRows + 1}`,
                  title: t("optionN", { n: totalRows + 1 }),
                  next_node_key: "",
                },
              ],
            }
          : s,
      ),
    });
  const removeRow = (sIdx: number, rIdx: number) =>
    onUpdateConfig({
      sections: sections.map((s, i) =>
        i === sIdx ? { ...s, rows: s.rows.filter((_, j) => j !== rIdx) } : s,
      ),
    });

  return (
    <div className="space-y-3">
      <HeaderMediaSelector
        headerType={cfg.header_type || (cfg.header_text ? "text" : "none")}
        headerText={cfg.header_text}
        headerMediaUrl={cfg.header_media_url}
        headerFilename={cfg.header_filename}
        onChange={(patch) => onUpdateConfig(patch)}
      />
      <PromptOrTextInput
        mode={((cfg as any).text_mode as "static" | "prompt") || "static"}
        text={cfg.text ?? ""}
        prompt={(cfg as any).prompt ?? ""}
        fallbackText={(cfg as any).fallback_text ?? ""}
        label={t("bodyText")}
        allNodes={allNodes}
        onChange={(patch) => onUpdateConfig(patch)}
      />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <TextRow
          label={t("buttonLabel")}
          value={cfg.button_label ?? ""}
          onChange={(v) => onUpdateConfig({ button_label: v })}
        />
        <TextRow
          label={t("footerText")}
          value={cfg.footer_text ?? ""}
          onChange={(v) => onUpdateConfig({ footer_text: v })}
        />
      </div>

      <div className="mt-2">
        <label className="mb-2 block text-xs text-muted-foreground">
          {t("rowsHelp")}
        </label>
        {sections.map((section, sIdx) => (
          <div
            key={sIdx}
            className="mb-3 rounded-md border border-border bg-muted/40 p-3"
          >
            <div className="mb-2 flex items-center gap-2">
              <Input
                value={section.title ?? ""}
                onChange={(e) =>
                  updateSection(sIdx, { title: e.target.value })
                }
                placeholder={t("sectionTitlePlaceholder", { count: sIdx + 1 })}
                className="bg-muted text-xs"
              />
              {sections.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeSection(sIdx)}
                  className="shrink-0 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                  aria-label={t("removeSection")}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
            {section.rows.map((row, rIdx) => (
              <div
                key={rIdx}
                className={cn(
                  "mb-2 grid grid-cols-1 gap-2",
                  showAdvanced
                    ? "md:grid-cols-[1fr_2fr_2fr_auto]"
                    : "md:grid-cols-[2fr_2fr_auto]",
                )}
              >
                {showAdvanced && (
                  <Input
                    value={row.reply_id}
                    onChange={(e) =>
                      updateRow(sIdx, rIdx, {
                        reply_id: slugify(
                          e.target.value,
                          `row_${rIdx + 1}`,
                        ),
                      })
                    }
                    placeholder="reply_id"
                    className="bg-muted font-mono text-xs"
                  />
                )}
                <Input
                  value={row.title}
                  onChange={(e) =>
                    updateRow(sIdx, rIdx, { title: e.target.value })
                  }
                  placeholder={t("rowTitlePlaceholder")}
                  className="bg-muted"
                  maxLength={24}
                />
                <NodeKeySelect
                  value={row.next_node_key || null}
                  nodes={allNodes}
                  excludeKey={currentKey}
                  onChange={(v) =>
                    updateRow(sIdx, rIdx, { next_node_key: v ?? "" })
                  }
                  placeholder={t("nextNodePlaceholder")}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeRow(sIdx, rIdx)}
                  className="text-red-400 hover:bg-red-500/10 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
            {totalRows < 10 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => addRow(sIdx)}
                className="mt-1"
              >
                <Plus className="h-3.5 w-3.5" />
                {t("addRow")}
              </Button>
            )}
          </div>
        ))}
        {/* WhatsApp's interactive-list spec caps sections at 10. Group rows
            by category (Billing / Support / Sales etc.) to give customers a
            scannable menu. */}
        {sections.length < 10 && (
          <Button variant="outline" size="sm" onClick={addSection}>
            <Plus className="h-3.5 w-3.5" />
            {t("addSection")}
          </Button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// condition
// ============================================================

interface ConditionCfg {
  subject?: "var" | "tag" | "contact_field" | "channel";
  subject_key?: string;
  operator?:
    | "equals"
    | "contains"
    | "present"
    | "absent"
    | "greater_than"
    | "less_than"
    | "greater_or_equal"
    | "less_or_equal";
  value?: string;
  true_next?: string;
  false_next?: string;
}

interface UserTag {
  id: string;
  name: string;
  color?: string;
}

function ConditionForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  t,
}: {
  cfg: ConditionCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  const tags = useUserTags();

  const subject = cfg.subject ?? "var";
  const operator = cfg.operator ?? "equals";
  const showValue =
    operator === "equals" ||
    operator === "contains" ||
    operator === "greater_than" ||
    operator === "less_than" ||
    operator === "greater_or_equal" ||
    operator === "less_or_equal";

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">{t("ifLabel")}</label>
          <Select
            value={subject}
            onValueChange={(v) =>
              onUpdateConfig({ subject: v as ConditionCfg["subject"] })
            }
          >
            <SelectTrigger className="bg-muted">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="var">{t("capturedVariable")}</SelectItem>
              <SelectItem value="tag">{t("contactHasTag")}</SelectItem>
              <SelectItem value="contact_field">{t("contactField")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-xs text-muted-foreground">
            {subject === "var"
              ? t("varName")
              : subject === "tag"
                ? t("tagLabel")
                : t("fieldLabel")}
          </label>
          {subject === "tag" && tags.length > 0 ? (
            <Select
              value={cfg.subject_key ?? ""}
              onValueChange={(v) => onUpdateConfig({ subject_key: v })}
            >
              <SelectTrigger className="bg-muted">
                <SelectValue placeholder={t("pickTag")} />
              </SelectTrigger>
              <SelectContent>
                {tags.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : subject === "contact_field" ? (
            <Select
              value={cfg.subject_key ?? ""}
              onValueChange={(v) => onUpdateConfig({ subject_key: v })}
            >
              <SelectTrigger className="bg-muted">
                <SelectValue placeholder={t("pickField")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">name</SelectItem>
                <SelectItem value="email">email</SelectItem>
                <SelectItem value="phone">phone</SelectItem>
                <SelectItem value="company">company</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <Input
              value={cfg.subject_key ?? ""}
              onChange={(e) =>
                onUpdateConfig({ subject_key: e.target.value })
              }
              placeholder={subject === "var" ? t("varKeyPlaceholder") : t("tagUuidPlaceholder")}
              className="bg-muted font-mono text-xs"
            />
          )}
        </div>
      </div>

      <div
        className={cn(
          "grid grid-cols-1 gap-3",
          showValue ? "md:grid-cols-2" : "",
        )}
      >
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">{t("operatorLabel")}</label>
          <Select
            value={operator}
            onValueChange={(v) =>
              onUpdateConfig({ operator: v as ConditionCfg["operator"] })
            }
          >
            <SelectTrigger className="bg-muted">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="present">{t("isPresent")}</SelectItem>
              <SelectItem value="absent">{t("isAbsent")}</SelectItem>
              <SelectItem value="equals">{t("equals")}</SelectItem>
              <SelectItem value="contains">{t("contains")}</SelectItem>
              <SelectItem value="greater_than">Greater than (&gt;)</SelectItem>
              <SelectItem value="less_than">Less than (&lt;)</SelectItem>
              <SelectItem value="greater_or_equal">Greater or equal (&gt;=)</SelectItem>
              <SelectItem value="less_or_equal">Less or equal (&lt;=)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {showValue && (
          <div>
            <label className="mb-1 block text-xs text-muted-foreground">{t("valueLabel")}</label>
            <Input
              value={cfg.value ?? ""}
              onChange={(e) => onUpdateConfig({ value: e.target.value })}
              className="bg-muted"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <NextNodeRow
          value={cfg.true_next ?? ""}
          allNodes={allNodes}
          currentKey={currentKey}
          onChange={(v) => onUpdateConfig({ true_next: v })}
          label={t("ifTrueAdvance")}
        />
        <NextNodeRow
          value={cfg.false_next ?? ""}
          allNodes={allNodes}
          currentKey={currentKey}
          onChange={(v) => onUpdateConfig({ false_next: v })}
          label={t("ifFalseAdvance")}
        />
      </div>
    </>
  );
}

// ============================================================
// set_tag
// ============================================================

interface SetTagCfg {
  mode?: "add" | "remove";
  tag_id?: string;
  next_node_key?: string;
}

function SetTagForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  t,
}: {
  cfg: SetTagCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  const tags = useUserTags();

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">{t("actionLabel")}</label>
          <Select
            value={cfg.mode ?? "add"}
            onValueChange={(v) =>
              onUpdateConfig({ mode: v as SetTagCfg["mode"] })
            }
          >
            <SelectTrigger className="bg-muted">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="add">{t("addTag")}</SelectItem>
              <SelectItem value="remove">{t("removeTag")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">{t("tagLabel")}</label>
          {tags.length > 0 ? (
            <Select
              value={cfg.tag_id ?? ""}
              onValueChange={(v) => onUpdateConfig({ tag_id: v })}
            >
              <SelectTrigger className="bg-muted">
                <SelectValue placeholder={t("pickTag")} />
              </SelectTrigger>
              <SelectContent>
                {tags.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Input
              value={cfg.tag_id ?? ""}
              onChange={(e) => onUpdateConfig({ tag_id: e.target.value })}
              placeholder={t("tagUuidPlaceholder")}
              className="bg-muted font-mono text-xs"
            />
          )}
        </div>
      </div>
      <NextNodeRow
        value={cfg.next_node_key ?? ""}
        allNodes={allNodes}
        currentKey={currentKey}
        onChange={(v) => onUpdateConfig({ next_node_key: v })}
        label={t("thenAdvanceTo")}
      />
    </>
  );
}

/**
 * Shared loader for both `condition` (subject=tag) and `set_tag`.
 * Falls back to raw UUID input if the endpoint is absent on older
 * deployments — the form remains authorable in that case.
 */
function useUserTags(): UserTag[] {
  const [tags, setTags] = useState<UserTag[]>([]);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/tags").catch(() => null);
        if (!res || !res.ok) return;
        const json = (await res.json()) as { tags?: UserTag[] };
        if (!cancelled) setTags(json.tags ?? []);
      } catch {
        // Tags endpoint absent — caller falls back to raw input.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return tags;
}

// ============================================================
// send_media
// ============================================================

interface SendMediaCfg {
  media_type?: "image" | "video" | "document" | "audio";
  media_url?: string;
  caption?: string;
  filename?: string;
  voice?: boolean;
  next_node_key?: string;
}

// Mirrors the bucket's allowed_mime_types from migration 016. Kept in
// sync with the storage policy so the picker rejects unsupported files
// before they hit the network rather than failing with a confusing
// Supabase RLS / mime-type error.
const MEDIA_ACCEPT: Record<NonNullable<SendMediaCfg["media_type"]>, string> = {
  image: "image/png,image/jpeg,image/webp",
  video: "video/mp4,video/3gpp",
  document:
    "application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain",
  audio: "audio/mpeg,audio/ogg,audio/mp4,audio/aac,audio/amr,audio/*",
};

const FLOW_MEDIA_BUCKET = "flow-media";

function SendMediaForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  t,
}: {
  cfg: SendMediaCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const mediaType = cfg.media_type ?? "image";
  const isDocument = mediaType === "document";
  const displayName =
    cfg.filename ||
    (cfg.media_url ? cfg.media_url.split("/").pop() ?? "" : "");

  const handleFile = useCallback(
    async (file: File) => {
      if (file.size > MEDIA_MAX_BYTES) {
        toast.error(
          t("fileTooLarge", { size: (file.size / 1024 / 1024).toFixed(1) }),
        );
        return;
      }
      setUploading(true);
      try {
        // Account-scoped upload (path `account-<id>/...`) — see
        // uploadAccountMedia + migration 020's flow-media RLS policy.
        const { publicUrl } = await uploadAccountMedia(FLOW_MEDIA_BUCKET, file);
        // Patch all fields in one call so the form doesn't re-render
        // with a half-uploaded state.
        onUpdateConfig({
          media_url: publicUrl,
          filename: file.name,
        });
        toast.success(t("fileUploaded"));
      } catch (err) {
        const msg = err instanceof Error ? err.message : t("uploadFailed");
        toast.error(msg);
      } finally {
        setUploading(false);
      }
    },
    [onUpdateConfig, t],
  );

  const handleClear = () => {
    onUpdateConfig({ media_url: "", filename: "" });
  };

  return (
    <>
      <div>
        <label className="mb-1 block text-xs text-muted-foreground">{t("mediaTypeLabel")}</label>
        <Select
          value={mediaType}
          onValueChange={(v) => {
            // Changing type clears the existing file — the bucket
            // accepts different MIME sets per type and a previously
            // uploaded PDF can't be sent as an image.
            onUpdateConfig({
              media_type: v as NonNullable<SendMediaCfg["media_type"]>,
              media_url: "",
              filename: "",
            });
          }}
        >
          <SelectTrigger className="bg-muted">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="image">{t("imageLabel")}</SelectItem>
            <SelectItem value="video">{t("videoLabel")}</SelectItem>
            <SelectItem value="audio">{t("audioLabel") || "Audio (MP3, OGG, AAC, AMR)"}</SelectItem>
            <SelectItem value="document">
              {t("documentLabel")}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {mediaType === "audio" && (
        <div className="flex items-center gap-2 rounded-md border border-border bg-muted/40 p-2.5">
          <input
            type="checkbox"
            id="voice-toggle"
            checked={!!cfg.voice}
            onChange={(e) => onUpdateConfig({ voice: e.target.checked })}
            className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
          />
          <label htmlFor="voice-toggle" className="text-xs text-muted-foreground cursor-pointer select-none">
            {t("voiceMemoLabel") || "Send as voice memo (playable audio waveform)"}
          </label>
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs text-muted-foreground">{t("fileLabel")}</label>
        {cfg.media_url ? (
          <div className="flex items-center gap-2 rounded-md border border-border bg-muted px-3 py-2 text-xs">
            <Paperclip className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
            <a
              href={cfg.media_url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 flex-1 truncate text-foreground hover:text-cyan-300"
              title={displayName || cfg.media_url}
            >
              {displayName || cfg.media_url}
            </a>
            <button
              type="button"
              onClick={handleClear}
              className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={t("removeFile")}
              disabled={uploading}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-border bg-card px-3 py-4 text-xs text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {t("uploading")}
              </>
            ) : (
              <>
                <Upload className="h-3.5 w-3.5" />
                {t("clickToUpload")}
              </>
            )}
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept={MEDIA_ACCEPT[mediaType]}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
            // Reset so picking the same file twice still fires onChange.
            e.target.value = "";
          }}
        />
      </div>

      <TextRow
        label={t("captionLabel")}
        value={cfg.caption ?? ""}
        onChange={(v) => onUpdateConfig({ caption: v })}
        rows={2}
      />

      {isDocument && (
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("filenameLabel")}
          </label>
          <Input
            value={cfg.filename ?? ""}
            onChange={(e) => onUpdateConfig({ filename: e.target.value })}
            placeholder={t("filenamePlaceholder")}
            className="bg-muted text-xs"
          />
        </div>
      )}

      <NextNodeRow
        value={cfg.next_node_key ?? ""}
        allNodes={allNodes}
        currentKey={currentKey}
        onChange={(v) => onUpdateConfig({ next_node_key: v })}
        label={t("advanceAfterSending")}
      />
    </>
  );
}

// ============================================================
// send_location
// ============================================================

interface SendLocationCfg {
  latitude?: number | string;
  longitude?: number | string;
  name?: string;
  address?: string;
  next_node_key?: string;
}

function SendLocationForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  t,
}: {
  cfg: SendLocationCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("latitudeLabel") || "Latitude (required)"}
          </label>
          <Input
            value={cfg.latitude ?? ""}
            onChange={(e) => onUpdateConfig({ latitude: e.target.value })}
            placeholder="37.442162"
            className="bg-muted font-mono text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("longitudeLabel") || "Longitude (required)"}
          </label>
          <Input
            value={cfg.longitude ?? ""}
            onChange={(e) => onUpdateConfig({ longitude: e.target.value })}
            placeholder="-122.161535"
            className="bg-muted font-mono text-xs"
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs text-muted-foreground">
          {t("locationNameLabel") || "Location name (optional)"}
        </label>
        <Input
          value={cfg.name ?? ""}
          onChange={(e) => onUpdateConfig({ name: e.target.value })}
          placeholder="Main Office"
          className="bg-muted text-xs"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-muted-foreground">
          {t("locationAddressLabel") || "Address (optional)"}
        </label>
        <Input
          value={cfg.address ?? ""}
          onChange={(e) => onUpdateConfig({ address: e.target.value })}
          placeholder="101 Forest Ave, Palo Alto, CA 94301"
          className="bg-muted text-xs"
        />
      </div>
      <NextNodeRow
        value={cfg.next_node_key ?? ""}
        allNodes={allNodes}
        currentKey={currentKey}
        onChange={(v) => onUpdateConfig({ next_node_key: v })}
        label={t("advanceAfterSending")}
      />
    </>
  );
}

// ============================================================
// send_contact
// ============================================================

interface SendContactCfg {
  formatted_name?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  phone_type?: string;
  email?: string;
  company?: string;
  title?: string;
  next_node_key?: string;
}

function SendContactForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  t,
}: {
  cfg: SendContactCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <>
      <div>
        <label className="mb-1 block text-xs text-muted-foreground">
          {t("contactFullNameLabel") || "Full name (required)"}
        </label>
        <Input
          value={cfg.formatted_name ?? ""}
          onChange={(e) => onUpdateConfig({ formatted_name: e.target.value })}
          placeholder="Dr. Barbara Johnson"
          className="bg-muted text-xs"
        />
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            First name (optional)
          </label>
          <Input
            value={cfg.first_name ?? ""}
            onChange={(e) => onUpdateConfig({ first_name: e.target.value })}
            placeholder="Barbara"
            className="bg-muted text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            Last name (optional)
          </label>
          <Input
            value={cfg.last_name ?? ""}
            onChange={(e) => onUpdateConfig({ last_name: e.target.value })}
            placeholder="Johnson"
            className="bg-muted text-xs"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("contactPhoneLabel") || "Phone number"}
          </label>
          <Input
            value={cfg.phone ?? ""}
            onChange={(e) => onUpdateConfig({ phone: e.target.value })}
            placeholder="+16505551234"
            className="bg-muted font-mono text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("contactPhoneTypeLabel") || "Phone type"}
          </label>
          <Select
            value={cfg.phone_type ?? "CELL"}
            onValueChange={(v) => onUpdateConfig({ phone_type: v })}
          >
            <SelectTrigger className="bg-muted text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="CELL">Mobile / Cell</SelectItem>
              <SelectItem value="WORK">Work</SelectItem>
              <SelectItem value="HOME">Home</SelectItem>
              <SelectItem value="MAIN">Main</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("contactEmailLabel") || "Email"}
          </label>
          <Input
            value={cfg.email ?? ""}
            onChange={(e) => onUpdateConfig({ email: e.target.value })}
            placeholder="barbara@example.com"
            className="bg-muted text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("contactCompanyLabel") || "Company / Organization"}
          </label>
          <Input
            value={cfg.company ?? ""}
            onChange={(e) => onUpdateConfig({ company: e.target.value })}
            placeholder="Acme Corp"
            className="bg-muted text-xs"
          />
        </div>
      </div>
      <NextNodeRow
        value={cfg.next_node_key ?? ""}
        allNodes={allNodes}
        currentKey={currentKey}
        onChange={(v) => onUpdateConfig({ next_node_key: v })}
        label={t("advanceAfterSending")}
      />
    </>
  );
}

// ============================================================
// request_address
// ============================================================

interface RequestAddressCfg {
  text?: string;
  country?: string;
  header?: string;
  footer?: string;
  next_node_key?: string;
}

function RequestAddressForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  t,
}: {
  cfg: RequestAddressCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <>
      <TextRow
        label={t("addressRequestPromptLabel") || "Message text (required)"}
        value={cfg.text ?? ""}
        onChange={(v) => onUpdateConfig({ text: v })}
        placeholder="Please provide your delivery address to proceed with the shipment."
        rows={3}
      />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("addressCountryLabel") || "Country (2-letter ISO code)"}
          </label>
          <Input
            value={cfg.country ?? "IN"}
            onChange={(e) => onUpdateConfig({ country: e.target.value.toUpperCase() })}
            placeholder="IN"
            maxLength={2}
            className="bg-muted font-mono uppercase text-xs"
          />
          <p className="mt-1 text-[10px] text-muted-foreground">
            Meta native address form is officially supported for IN & SG. Other countries receive a native location request button.
          </p>
        </div>
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">
            {t("addressHeaderLabel") || "Header text (optional)"}
          </label>
          <Input
            value={cfg.header ?? ""}
            onChange={(e) => onUpdateConfig({ header: e.target.value })}
            placeholder="Delivery Address"
            className="bg-muted text-xs"
          />
        </div>
      </div>
      <NextNodeRow
        value={cfg.next_node_key ?? ""}
        allNodes={allNodes}
        currentKey={currentKey}
        onChange={(v) => onUpdateConfig({ next_node_key: v })}
        label={t("advanceAfterSending")}
      />
    </>
  );
}

// ============================================================
// send_carousel
// ============================================================

interface SendCarouselCfg {
  text?: string;
  cards?: Array<{
    card_index?: number;
    header_image_url?: string;
    body_text?: string;
    buttons?: Array<{
      reply_id: string;
      title: string;
      next_node_key: string;
    }>;
  }>;
}

function SendCarouselForm({
  cfg,
  allNodes,
  currentKey,
  onUpdateConfig,
  showAdvanced,
  t,
}: {
  cfg: SendCarouselCfg;
  allNodes: BuilderNode[];
  currentKey: string;
  onUpdateConfig: (patch: Record<string, unknown>) => void;
  showAdvanced: boolean;
  t: ReturnType<typeof useTranslations>;
}) {
  const cards = cfg.cards ?? [];

  const updateCard = (
    cardIdx: number,
    patch: Partial<NonNullable<SendCarouselCfg["cards"]>[number]>,
  ) => {
    onUpdateConfig({
      cards: cards.map((c, i) => (i === cardIdx ? { ...c, ...patch } : c)),
    });
  };

  const addCard = () => {
    const buttonCount = cards[0]?.buttons?.length || 1;
    const newButtons = Array.from({ length: buttonCount }, (_, i) => ({
      reply_id: `card_${cards.length + 1}_btn_${i + 1}`,
      title: t("defaultOptionTitle") || "Select",
      next_node_key: "",
    }));

    onUpdateConfig({
      cards: [
        ...cards,
        {
          header_image_url: "",
          body_text: "",
          buttons: newButtons,
        },
      ],
    });
  };

  const removeCard = (idx: number) => {
    onUpdateConfig({
      cards: cards.filter((_, i) => i !== idx),
    });
  };

  const updateCardButton = (
    cardIdx: number,
    btnIdx: number,
    patch: Partial<{ reply_id: string; title: string; next_node_key: string }>,
  ) => {
    const card = cards[cardIdx];
    if (!card) return;
    const buttons = card.buttons ?? [];
    updateCard(cardIdx, {
      buttons: buttons.map((b, i) => (i === btnIdx ? { ...b, ...patch } : b)),
    });
  };

  const addCardButton = (cardIdx: number) => {
    const card = cards[cardIdx];
    if (!card) return;
    const buttons = card.buttons ?? [];
    const newButtons = [
      ...buttons,
      {
        reply_id: `card_${cardIdx + 1}_btn_${buttons.length + 1}`,
        title: t("defaultOptionTitle") || "Select",
        next_node_key: "",
      },
    ];
    updateCard(cardIdx, { buttons: newButtons });
  };

  const removeCardButton = (cardIdx: number, btnIdx: number) => {
    const card = cards[cardIdx];
    if (!card) return;
    const buttons = card.buttons ?? [];
    updateCard(cardIdx, {
      buttons: buttons.filter((_, i) => i !== btnIdx),
    });
  };

  return (
    <>
      <TextRow
        label={t("textToCustomer")}
        value={cfg.text ?? ""}
        onChange={(v) => onUpdateConfig({ text: v })}
        rows={2}
      />

      <div className="mt-2 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-xs font-medium text-foreground">
              {t("carouselCardsHelp")}
            </label>
            <p className="text-[11px] text-muted-foreground">
              {t("cardButtonsMatchHint")}
            </p>
          </div>
          {cards.length < 10 && (
            <Button
              variant="outline"
              size="sm"
              onClick={addCard}
              className="h-7 text-xs"
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              {t("addCard")}
            </Button>
          )}
        </div>

        <div className="space-y-4">
          {cards.map((card, cIdx) => (
            <CarouselCardItem
              key={cIdx}
              card={card}
              cIdx={cIdx}
              canDelete={cards.length > 2}
              allNodes={allNodes}
              currentKey={currentKey}
              showAdvanced={showAdvanced}
              onUpdateCard={(patch) => updateCard(cIdx, patch)}
              onRemoveCard={() => removeCard(cIdx)}
              onUpdateButton={(bIdx, patch) => updateCardButton(cIdx, bIdx, patch)}
              onAddButton={() => addCardButton(cIdx)}
              onRemoveButton={(bIdx) => removeCardButton(cIdx, bIdx)}
              t={t}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function CarouselCardItem({
  card,
  cIdx,
  canDelete,
  allNodes,
  currentKey,
  showAdvanced,
  onUpdateCard,
  onRemoveCard,
  onUpdateButton,
  onAddButton,
  onRemoveButton,
  t,
}: {
  card: NonNullable<SendCarouselCfg["cards"]>[number];
  cIdx: number;
  canDelete: boolean;
  allNodes: BuilderNode[];
  currentKey: string;
  showAdvanced: boolean;
  onUpdateCard: (patch: Partial<NonNullable<SendCarouselCfg["cards"]>[number]>) => void;
  onRemoveCard: () => void;
  onUpdateButton: (
    btnIdx: number,
    patch: Partial<{ reply_id: string; title: string; next_node_key: string }>,
  ) => void;
  onAddButton: () => void;
  onRemoveButton: (btnIdx: number) => void;
  t: ReturnType<typeof useTranslations>;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const buttons = card.buttons ?? [];

  const handleFile = useCallback(
    async (file: File) => {
      if (file.size > MEDIA_MAX_BYTES) {
        toast.error(
          t("fileTooLarge", { size: (file.size / 1024 / 1024).toFixed(1) }),
        );
        return;
      }
      setUploading(true);
      try {
        const { publicUrl } = await uploadAccountMedia(FLOW_MEDIA_BUCKET, file);
        onUpdateCard({ header_image_url: publicUrl });
        toast.success(t("fileUploaded"));
      } catch (err) {
        const msg = err instanceof Error ? err.message : t("uploadFailed");
        toast.error(msg);
      } finally {
        setUploading(false);
      }
    },
    [onUpdateCard, t],
  );

  return (
    <div className="rounded-lg border border-border bg-muted/40 p-3 space-y-3">
      <div className="flex items-center justify-between border-b border-border/60 pb-2">
        <span className="text-xs font-semibold text-foreground">
          {t("cardN", { n: cIdx + 1 })}
        </span>
        {canDelete && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onRemoveCard}
            className="h-6 px-2 text-red-400 hover:bg-red-500/10 hover:text-red-300"
            aria-label={t("removeCard")}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>

      {/* Header Image Section */}
      <div className="space-y-1.5">
        <label className="block text-xs text-muted-foreground">
          {t("cardImageLabel")}
        </label>
        {card.header_image_url ? (
          <div className="space-y-2">
            <div className="relative inline-block overflow-hidden rounded-md border border-border bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.header_image_url}
                alt={`Card ${cIdx + 1}`}
                className="h-28 w-44 object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <button
                type="button"
                onClick={() => onUpdateCard({ header_image_url: "" })}
                className="absolute right-1 top-1 rounded bg-black/60 p-1 text-white hover:bg-black/80"
                aria-label={t("removeFile")}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <Input
              value={card.header_image_url}
              onChange={(e) => onUpdateCard({ header_image_url: e.target.value })}
              placeholder={t("cardImageUrlPlaceholder")}
              className="bg-muted text-xs font-mono"
            />
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="bg-muted text-xs"
              >
                {uploading ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    {t("uploading")}
                  </>
                ) : (
                  <>
                    <Upload className="mr-1.5 h-3.5 w-3.5" />
                    {t("uploadCardImage")}
                  </>
                )}
              </Button>
              <span className="text-xs text-muted-foreground">or</span>
              <Input
                value={card.header_image_url ?? ""}
                onChange={(e) => onUpdateCard({ header_image_url: e.target.value })}
                placeholder={t("cardImageUrlPlaceholder")}
                className="bg-muted text-xs flex-1"
              />
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handleFile(f);
                e.target.value = "";
              }}
            />
          </div>
        )}
      </div>

      {/* Description Body */}
      <div>
        <div className="mb-1 flex items-center justify-between">
          <label className="text-xs text-muted-foreground">
            {t("cardBodyLabel")}
          </label>
          <span className="text-[10px] text-muted-foreground">
            {(card.body_text?.length || 0)}/160
          </span>
        </div>
        <Input
          value={card.body_text ?? ""}
          onChange={(e) => onUpdateCard({ body_text: e.target.value })}
          placeholder={t("cardBodyPlaceholder")}
          maxLength={160}
          className="bg-muted text-xs"
        />
      </div>

      {/* Card Buttons */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground">
          {t("cardButtonsHelp")}
        </label>
        <div className="space-y-2">
          {buttons.map((b, bIdx) => (
            <div
              key={bIdx}
              className={cn(
                "grid grid-cols-1 gap-2 rounded border border-border bg-background p-2.5",
                showAdvanced
                  ? "md:grid-cols-[1fr_2fr_2fr_auto]"
                  : "md:grid-cols-[2fr_2fr_auto]",
              )}
            >
              {showAdvanced && (
                <Input
                  value={b.reply_id}
                  onChange={(e) =>
                    onUpdateButton(bIdx, {
                      reply_id: slugify(
                        e.target.value,
                        `card_${cIdx + 1}_btn_${bIdx + 1}`,
                      ),
                    })
                  }
                  placeholder="reply_id"
                  className="bg-muted font-mono text-xs"
                />
              )}
              <Input
                value={b.title}
                onChange={(e) => onUpdateButton(bIdx, { title: e.target.value })}
                placeholder={t("cardButtonTitlePlaceholder")}
                maxLength={25}
                className="bg-muted text-xs"
              />
              <NodeKeySelect
                value={b.next_node_key || null}
                nodes={allNodes}
                excludeKey={currentKey}
                onChange={(v) => onUpdateButton(bIdx, { next_node_key: v ?? "" })}
                placeholder={t("nextNodePlaceholder")}
              />
              {buttons.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveButton(bIdx)}
                  className="h-8 px-2 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          ))}
        </div>
        {buttons.length < 2 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onAddButton}
            className="mt-1 h-7 text-xs"
          >
            <Plus className="mr-1 h-3.5 w-3.5" />
            {t("addButton")}
          </Button>
        )}
      </div>
    </div>
  );
}
