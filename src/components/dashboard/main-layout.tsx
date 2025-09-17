'use client';

import { useState } from 'react';
import { Bell, Bot, Cpu, History, LayoutDashboard } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Overview } from '@/components/dashboard/overview';
import { Alerts } from '@/components/dashboard/alerts';
import { Reports } from '@/components/dashboard/reports';
import { LogAnalyzer } from '@/components/dashboard/log-analyzer';

type View = 'dashboard' | 'alerts' | 'reports' | 'logs';

function Menu() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const { setOpenMobile } = useSidebar();

  const handleMenuClick = (view: View) => {
    setActiveView(view);
    setOpenMobile(false); // Close mobile sidebar on selection
  };
  
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Overview />;
      case 'alerts':
        return <Alerts />;
      case 'reports':
        return <Reports />;
      case 'logs':
        return <LogAnalyzer />;
      default:
        return <Overview />;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
    { id: 'alerts', label: 'Alerts', icon: <Bell /> },
    { id: 'reports', label: 'Reports', icon: <History /> },
    { id: 'logs', label: 'Log Analysis', icon: <Bot /> },
  ];

  return (
    <>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
              <Cpu className="text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">StatusEye</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  onClick={() => handleMenuClick(item.id as View)}
                  isActive={activeView === item.id}
                  tooltip={{ children: item.label }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card/50 px-6">
          <SidebarTrigger className="md:hidden" />
          <h2 className="text-lg font-semibold capitalize tracking-wide">
            {activeView === 'logs' ? 'Log Analysis' : activeView}
          </h2>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6">{renderView()}</main>
      </SidebarInset>
    </>
  );
}


export function MainLayout() {
  return (
    <SidebarProvider>
        <Menu />
    </SidebarProvider>
  );
}
