"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, BarChart3, MousePointerClick, Ban, FileText, Code, Menu, Bell, User } from "lucide-react"

const sidebarItems = [
  {
    title: "Campaigns",
    href: "/dashboard/campaigns",
    icon: LayoutDashboard,
  },
  {
    title: "Statistics",
    href: "/dashboard/statistics",
    icon: BarChart3,
  },
  {
    title: "Conversion",
    href: "/dashboard/conversion",
    icon: MousePointerClick,
  },
  {
    title: "Blacklist",
    href: "/dashboard/blacklist",
    icon: Ban,
  },
  {
    title: "Documentation",
    href: "/dashboard/documentation",
    icon: FileText,
  },
  {
    title: "API",
    href: "/dashboard/api",
    icon: Code,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-16 bg-gradient-to-b from-indigo-900 to-blue-900 flex flex-col items-center py-4 space-y-8">
        {/* Menu Button */}
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 mt-4">
          <Menu className="w-5 h-5" />
        </button>

        {/* Navigation Icons */}
        <nav className="flex-1 flex flex-col space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                  isActive ? "bg-white/20 text-white" : "text-white/60 hover:text-white hover:bg-white/10",
                )}
                title={item.title}
              >
                <Icon className="w-5 h-5" />
              </Link>
            )
          })}
        </nav>

        {/* Bottom Icons */}
        <div className="space-y-2">
          <button className="w-10 h-10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10">
            <Bell className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10">
            <User className="w-5 h-5" />
          </button>
        </div>
      </aside>
    </div>
  )
}
