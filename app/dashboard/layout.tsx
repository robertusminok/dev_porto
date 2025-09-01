"use client";

import { useState } from "react";
import SideNav from "@/app/ui/dashboard/sidenav";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      {/* Tombol hamburger */}
      <div className="absolute top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded bg-gray-800 text-white hover:bg-gray-700 transition"
        >
          ☰
        </button>
      </div>

      {/* Sidebar */}
      {isOpen && (
        <div className="w-full flex-none md:w-64 bg-gray-100 md:block shadow-lg">
          <SideNav />
        </div>
      )}

      {/* Konten utama */}
      <div className="flex-grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}
