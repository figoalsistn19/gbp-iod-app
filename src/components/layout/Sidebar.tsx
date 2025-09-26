// import React, { FC, useState } from "react";
// import Image from "next/image";
// import {
//   LogoIcon,
//   HomeIcon,
//   SettingsIcon,
//   ChatbotIcon,
//   DashboardIcon,
//   LogoutIcon,
//   ChevronDoubleLeftIcon,
// } from "../icons/SidebarIcons";



// type NavItem = {
//   name: string;
//   icon: FC<{ className?: string }>;
//   href: string;
// };

// type SidebarProps = {
//   isCollapsed: boolean;
//   toggleSidebar: () => void;
// };

// export const Sidebar: FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
//   const [isHovered, setIsHovered] = useState(false);
//   const isExpanded = !isCollapsed || isHovered;
//   const mainNavItems: NavItem[] = [
//     { name: 'Homepage', icon: HomeIcon, href: '#' },
//     { name: 'Dashboard', icon: DashboardIcon, href: '#' },
//     { name: 'Chatbot', icon: ChatbotIcon, href: '#' },
//   ];

//   const bottomNavItems: NavItem[] = [
//     { name: 'Settings', icon: SettingsIcon, href: '#' },
//     { name: 'Logout', icon: LogoutIcon, href: '#' },
//   ];

//   const NavLink: FC<{ item: NavItem }> = ({ item }) => (
//     <a
//       href={item.href}
//       className="flex items-center p-3 my-1 rounded-lg text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200"
//     >
//       <item.icon className="h-6 w-6 flex-shrink-0" />
//       <span
//         className={`ml-4 font-medium whitespace-nowrap transition-opacity duration-200
//           ${isExpanded ? 'opacity-100' : 'opacity-0'}
//           ${item.name === 'Logout' ? 'text-red-500' : ''}
//         `}
//       >
//         {item.name}
//       </span>
//     </a>
//   );

//   return (
//     <aside
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//       className={`relative bg-white h-screen flex flex-col p-4 border-r border-gray-200 transition-all duration-300 ease-in-out ${
//         isExpanded ? 'w-64' : 'w-24'
//       }`}
//     >
//       {/* Logo */}
//       <div className="flex items-center p-2 mb-6">
//         {!isHovered ? (
//           <Image
//             src="/iod-logo.png"
//             alt="ILMUONEDATA Logo"
//             width={isExpanded ? 32 : 32}
//             height={isExpanded ? 32 : 32}
//             className="rounded-full"
//           />
//         ) : (
//           <>
//             <LogoIcon className="h-8 w-8 text-yellow-500 flex-shrink-0" />
//             <span className={`ml-3 text-xl font-bold text-gray-800 whitespace-nowrap transition-opacity duration-200`}>
//               ILMUONEDATA
//             </span>
//           </>
//         )}
//       </div>

//       {/* Main Menu */}
//       <nav className="flex-1">
//         <h2 className={`px-3 text-sm font-semibold text-gray-500 uppercase tracking-wider transition-opacity duration-200 ${isCollapsed ? 'text-center' : 'text-left'}`}>
//             {isCollapsed ? '' : 'Main Menu'}
//         </h2>
//         {mainNavItems.map((item) => (
//           <NavLink key={item.name} item={item} />
//         ))}
//       </nav>

//       {/* Bottom Menu */}
//       <nav>
//         {bottomNavItems.map((item) => (
//           <NavLink key={item.name} item={item} />
//         ))}
//       </nav>

//        {/* Toggle Button */}
//       <div className="absolute top-1/2 -right-3 transform -translate-y-1/2">
//         <button
//           onClick={toggleSidebar}
//           className="bg-white p-1.5 rounded-full border border-gray-300 shadow-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           <ChevronDoubleLeftIcon
//             className={`h-5 w-5 text-gray-600 transition-transform duration-300 ease-in-out ${
//               isCollapsed ? 'rotate-180' : 'rotate-0'
//             }`}
//           />
//         </button>
//       </div>

//     </aside>
//   );
// };

// src/components/layout/Sidebar.tsx

import React, { FC, SVGProps } from "react";
// Example icons
import { HomeIcon, ChartBarIcon, Cog6ToothIcon, ArrowLeftOnRectangleIcon, Bars3Icon } from '@heroicons/react/24/outline';

// Define the props interface directly in this file
interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
  return (
    // KEY CHANGE:
    // 1. `fixed top-0 left-0`: This makes the sidebar stick to the top-left of the viewport.
    // 2. `h-screen`: Ensures the sidebar always takes the full height of the screen.
    // 3. `z-50`: Puts the sidebar on a high z-index layer to stay on top of other content.
    // 4. `w-64` or `w-20`: Dynamically changes the width based on the `isCollapsed` prop.
    // 5. `transition-all`: For smooth width animation.
    <aside
      className={`bg-white text-gray-800 flex flex-col shadow-xl transition-all duration-300 ease-in-out
        fixed top-0 left-0 h-screen z-50
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}
    >
      {/* Logo and Toggle Button */}
      <div className={`flex items-center p-4 border-b ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && <span className="font-bold text-xl">My App</span>}
        <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-gray-100">
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-2">
        <a href="#" className={`flex items-center p-2 rounded-lg hover:bg-yellow-400 ${isCollapsed ? 'justify-center' : ''}`}>
          <HomeIcon className="h-6 w-6" />
          {!isCollapsed && <span className="ml-4">Home</span>}
        </a>
        <a href="#" className={`flex items-center p-2 rounded-lg hover:bg-yellow-400 ${isCollapsed ? 'justify-center' : ''}`}>
          <ChartBarIcon className="h-6 w-6" />
          {!isCollapsed && <span className="ml-4">Dashboard</span>}
        </a>
      </nav>

      {/* Bottom Links (Settings, Logout) */}
      <div className="p-4 border-t">
        <a href="#" className={`flex items-center p-2 rounded-lg hover:bg-yellow-400 ${isCollapsed ? 'justify-center' : ''}`}>
          <Cog6ToothIcon className="h-6 w-6" />
          {!isCollapsed && <span className="ml-4">Settings</span>}
        </a>
        <a href="#" className={`flex items-center p-2 rounded-lg hover:bg-yellow-400 ${isCollapsed ? 'justify-center' : ''}`}>
          <ArrowLeftOnRectangleIcon className="h-6 w-6 text-red-500" />
          {!isCollapsed && <span className="ml-4 text-red-500">Logout</span>}
        </a>
      </div>
    </aside>
  );
};