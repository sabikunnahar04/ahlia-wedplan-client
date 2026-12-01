
import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import DashboardSidebar from "@/components/dashboard/shared/DashboardSidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export const instant = false;

const DashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signin");
  }

  const role = session.user.role as "customer" | "vendor" | "admin";

  return (
    <SidebarProvider>
      <DashboardSidebar role={role} />

      <SidebarInset>
        <header className="flex h-12 items-center gap-3 border-b px-4 md:hidden">
          <SidebarTrigger />
          <span className="font-medium">Dashboard Menu</span>
        </header>

        {children}
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
