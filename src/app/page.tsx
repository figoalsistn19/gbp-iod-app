import type { NextPage } from 'next';
import React, { useState, FC, SVGProps, ReactNode } from 'react';
import Layout from '../component/layout/Layout';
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
const HomePage: NextPage = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Dashboard Utama</h1>
          <p className="text-gray-600 mb-8">
              Selamat datang di halaman utama. Konten Anda akan ditampilkan di sini. Sidebar di sebelah kiri dapat Anda buka dan tutup.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                  <h2 className="text-2xl font-semibold text-gray-700 mb-3">Analitik</h2>
                  <p className="text-gray-500">
                      Ini adalah area untuk menampilkan grafik dan data analitik penting.
                  </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                  <h2 className="text-2xl font-semibold text-gray-700 mb-3">Aktivitas Terbaru</h2>
                  <p className="text-gray-500">
                      Daftar aktivitas terbaru dari pengguna akan muncul di sini.
                  </p>
              </div>
          </div>
      </div>
    </Layout>
  );
};

export default HomePage;