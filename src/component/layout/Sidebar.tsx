import React, { FC, useState } from "react";
import {
  LogoIcon,
  HomeIcon,
  SettingsIcon,
  ChatbotIcon,
  DashboardIcon,
  LogoutIcon,
  ChevronDoubleLeftIcon,
} from "../icons/SidebarIcons";



type NavItem = {
  name: string;
  icon: FC<{ className?: string }>;
  href: string;
};

type SidebarProps = {
  isCollapsed: boolean;
  toggleSidebar: () => void;
};

export const Sidebar: FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isExpanded = !isCollapsed || isHovered;
  const mainNavItems: NavItem[] = [
    { name: 'Homepage', icon: HomeIcon, href: '#' },
    { name: 'Dashboard', icon: DashboardIcon, href: '#' },
    { name: 'Chatbot', icon: ChatbotIcon, href: '#' },
  ];

  const bottomNavItems: NavItem[] = [
    { name: 'Settings', icon: SettingsIcon, href: '#' },
    { name: 'Logout', icon: LogoutIcon, href: '#' },
  ];

  const NavLink: FC<{ item: NavItem }> = ({ item }) => (
    <a
      href={item.href}
      className="flex items-center p-3 my-1 rounded-lg text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200"
    >
      <item.icon className="h-6 w-6 flex-shrink-0" />
      <span
        className={`ml-4 font-medium whitespace-nowrap transition-opacity duration-200
          ${isExpanded ? 'opacity-100' : 'opacity-0'}
          ${item.name === 'Logout' ? 'text-red-500' : ''}
        `}
      >
        {item.name}
      </span>
    </a>
  );

  return (
    <aside
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative bg-white h-screen flex flex-col p-4 border-r border-gray-200 transition-all duration-300 ease-in-out ${
        isExpanded ? 'w-64' : 'w-24'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center p-2 mb-6">
        <LogoIcon className="h-8 w-8 text-yellow-500 flex-shrink-0" />
        <span className={`ml-3 text-xl font-bold text-gray-800 whitespace-nowrap transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
          ILMUONEDATA
        </span>
      </div>

      {/* Main Menu */}
      <nav className="flex-1">
        <h2 className={`px-3 text-sm font-semibold text-gray-500 uppercase tracking-wider transition-opacity duration-200 ${isCollapsed ? 'text-center' : 'text-left'}`}>
            {isCollapsed ? '' : 'Main Menu'}
        </h2>
        {mainNavItems.map((item) => (
          <NavLink key={item.name} item={item} />
        ))}
      </nav>

      {/* Bottom Menu */}
      <nav>
        {bottomNavItems.map((item) => (
          <NavLink key={item.name} item={item} />
        ))}
      </nav>

       {/* Toggle Button */}
      <div className="absolute top-1/2 -right-3 transform -translate-y-1/2">
        <button
          onClick={toggleSidebar}
          className="bg-white p-1.5 rounded-full border border-gray-300 shadow-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <ChevronDoubleLeftIcon
            className={`h-5 w-5 text-gray-600 transition-transform duration-300 ease-in-out ${
              isCollapsed ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </button>
      </div>

    </aside>
  );
};