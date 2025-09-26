// src/components/layout/Layout.tsx

'use client';
import React, { FC, useState, ReactNode, SVGProps } from "react";
import { Sidebar } from "./Sidebar"; // Assuming Sidebar is in the same folder

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    // The parent div no longer needs `min-h-screen` as the main content will handle scrolling.
    <div className="relative bg-gray-50 font-sans">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={() => setSidebarCollapsed(!isSidebarCollapsed)}
      />
      {/*
        KEY CHANGE:
        1. Added a dynamic margin-left (`ml-64` or `ml-20`) to push the content
           away from the fixed sidebar.
        2. Added transition classes for a smooth animation when the sidebar
           collapses or expands.
      */}
      <main
        className={`flex-1 p-8 transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        {children}
      </main>
    </div>
  );
};

export default Layout;