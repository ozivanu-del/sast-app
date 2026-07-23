"use client";

import { Bell, Search, LogOut, User } from "lucide-react";

interface HeaderProps {
  sidebarOpen: boolean;
}

export function Header({ sidebarOpen }: HeaderProps) {
  const userName = "Admin Sekolah";
  const schoolName = "SMKN 1 Jakarta";
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header
      className="fixed top-0 right-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-gray-200/60 flex items-center justify-between px-6 transition-all duration-300 shadow-sm"
      style={{ left: sidebarOpen ? "256px" : "80px" }}
    >
      <div className="flex items-center gap-4">
        <div>
          <p className="text-sm font-semibold text-gray-800">{schoolName}</p>
          <p className="text-xs text-gray-400">{today}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari..."
            className="w-64 h-9 pl-9 pr-4 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
          />
        </div>

        <button className="relative p-2.5 rounded-xl hover:bg-gray-100 transition">
          <Bell className="w-5 h-5 text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-md">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-gray-700">{userName}</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>

        <button className="p-2.5 rounded-xl hover:bg-gray-100 transition" title="Logout">
          <LogOut className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </header>
  );
}
