import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-base-100 text-base-content flex flex-col">
      {/* Sticky Top Header */}
      <Navbar />

      {/* Sidebar & Content Body */}
      <div className="flex flex-1 relative">
        <Sidebar />

        {/* Page Content & Footer Wrapper */}
        <div className="flex-1 flex flex-col min-h-[calc(100vh-4rem)]">
          <main className="flex-1 p-6 md:p-8 bg-base-200/30">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
