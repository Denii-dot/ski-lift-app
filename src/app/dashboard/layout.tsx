"use client";

import { AuthGuard } from "@/components/dashboard/layout/AuthGuard";
import { ClientDashboardLayout } from "@/components/dashboard/layout/ClientDashboardLayout";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <ClientDashboardLayout>{children}</ClientDashboardLayout>
    </AuthGuard>
  );
}
