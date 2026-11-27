import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getStore, storageMode } from "@/lib/store";
import { site } from "@/data/site";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const { total: newCount } = await getStore().list({ status: "new", pageSize: 1 });
  return (
    <AdminShell username={admin.username} newCount={newCount} siteName={site.name} storage={storageMode()}>
      {children}
    </AdminShell>
  );
}
