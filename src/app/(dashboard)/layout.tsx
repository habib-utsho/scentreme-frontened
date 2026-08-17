import { RoleGuard } from "@/components/auth/role-guard";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { ROLES } from "@/constants/roles";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.MODERATOR]}>
      <div className="flex min-h-screen">
        <DashboardSidebar />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </RoleGuard>
  );
}
