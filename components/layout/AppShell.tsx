"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, GraduationCap, Map, RefreshCcw } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils"; // This alias works for root folder too

const navItems = [
  { name: "Daily Pulse", href: "/dashboard", icon: LayoutDashboard },
  { name: "Student Exchange", href: "/exchange", icon: RefreshCcw },
  { name: "Explorer", href: "/explorer", icon: Map },
  { name: "Academic", href: "/academic", icon: GraduationCap },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-slate-900">Project Nexus</h1>
          <p className="text-xs text-slate-500">Campus Super-App</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-slate-900 text-white" 
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t">
            <div className="flex items-center gap-3">
                <UserButton />
                <span className="text-sm font-medium">My Profile</span>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}