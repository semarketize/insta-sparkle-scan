import { ReactNode } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/shared/AppSidebar';
import { UnifiedHeader } from '@/components/shared/UnifiedHeader';
import { CommandPalette } from '@/components/shared/CommandPalette';
import { Separator } from '@/components/ui/separator';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from '@/components/ui/breadcrumb';
interface DashboardLayoutProps {
  children: ReactNode;
  breadcrumbs?: {
    label: string;
    href?: string;
  }[];
}
export function DashboardLayout({
  children,
  breadcrumbs
}: DashboardLayoutProps) {
  return <SidebarProvider defaultOpen>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col w-full">
          <UnifiedHeader />
          
          

          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-[1440px] mx-auto w-full">
              {children}
            </div>
          </main>
        </div>

        <CommandPalette />
      </div>
    </SidebarProvider>;
}