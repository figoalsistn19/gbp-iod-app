'use client';
import React, { FC, useState, ReactNode, SVGProps } from "react";
import { Sidebar } from "./Sidebar";

interface NavItem {
  name: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  href: string;
}

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={() => setSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;