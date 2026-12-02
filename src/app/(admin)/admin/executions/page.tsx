import { requireSuperAdmin } from "@/lib/auth/account";
import { createAdminClient } from "@/lib/supabase/admin";
import { ExecutionsMonitor, type ExecutionRow } from "@/components/admin/executions-monitor";

export const dynamic = "force-dynamic";

export default async function AdminExecutionsPage() {
  await requireSuperAdmin();
  const adminClient = createAdminClient();

  // Load latest flow runs across all tenants
  const { data: runs } = await adminClient
    .from("flow_runs")
    .select(`
      id,
      flow_id,
      account_id,
      status,
      started_at,
      completed_at,
      error_message,
      flows (name),
      accounts (name)
    `)
    .order("started_at", { ascending: false })
    .limit(100);

  type RawRunRow = {
    id: string;
    flow_id: string;
    account_id: string;
    status: string;
    started_at: string;
    completed_at: string | null;
    error_message: string | null;
    flows: { name?: string | null } | { name?: string | null }[] | null;
    accounts: { name?: string | null } | { name?: string | null }[] | null;
  };

  const initialExecutions: ExecutionRow[] = ((runs || []) as unknown as RawRunRow[]).map((r) => {
    const flowObj = Array.isArray(r.flows) ? r.flows[0] : r.flows;
    const accountObj = Array.isArray(r.accounts) ? r.accounts[0] : r.accounts;
    return {
      id: r.id,
      flow_id: r.flow_id,
      flow_name: flowObj?.name || "Automated Flow",
      account_id: r.account_id,
      account_name: accountObj?.name || "Unknown Tenant",
      status: r.status,
      started_at: r.started_at,
      completed_at: r.completed_at,
      error_message: r.error_message,
    };
  });

  return <ExecutionsMonitor initialExecutions={initialExecutions} />;
}

