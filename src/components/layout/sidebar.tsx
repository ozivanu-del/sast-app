"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { MENU_ITEMS } from "@/lib/constants";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  School,
  Calendar,
  Camera,
  ClipboardCheck,
  BookOpen,
  Settings,
  ChevronLeft,
} from "lucide-react";

const iconMap: Record<string, any> = {
  LayoutDashboard,
  Users,
  GraduationCap,
  School,
  Calendar,
  Camera,
  ClipboardCheck,
  BookOpen,
  Settings,
};

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const userRole = "admin";

  const filteredMenu = MENU_ITEMS.filter((item) =>
    item.roles.includes(userRole)
  );

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen transition-all duration-300 shadow-xl",
        isOpen ? "w-64" : "w-20"
      )}
      style={{
        background: "linear-gradient(180deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-blue-400/30">
        {isOpen && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-blue-700 font-black text-lg">S</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-wide">SAST</h1>
              <p className="text-[10px] text-blue-200 -mt-0.5">Sekolah Terpadu</p>
            </div>
          </div>
        )}
        {!isOpen && (
          <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center mx-auto shadow-lg">
            <span className="text-blue-700 font-black text-lg">S</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-white/10 transition text-white/70 hover:text-white"
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 transition-transform",
              !isOpen && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Menu */}
      <nav className="p-3 space-y-1 mt-2">
        {filteredMenu.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white text-blue-700 shadow-lg shadow-blue-900/30"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              )}
              title={!isOpen ? item.label : undefined}
            >
              {Icon && (
                <Icon
                  className={cn(
                    "w-5 h-5 flex-shrink-0",
                    isActive ? "text-blue-600" : "text-blue-200"
                  )}
                />
              )}
              {isOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Info */}
      {isOpen && (
        <div className="absolute bottom-4 left-3 right-3">
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <p className="text-xs text-blue-200">Trial 30 Hari</p>
            <p className="text-[10px] text-blue-300/60 mt-0.5">sast.pages.dev</p>
          </div>
        </div>
      )}
    </aside>
  );
}
