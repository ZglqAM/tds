"use client"

import type React from "react"

import { Bell, User } from "lucide-react"

interface DashboardHeaderProps {
  title: string
  breadcrumbs?: { label: string; href?: string }[]
  action?: React.ReactNode
}

export function DashboardHeader({ title, breadcrumbs, action }: DashboardHeaderProps) {
  return (
    <div className="border-b bg-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b">
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <span>Dashboard</span>
          </div>
        </div>
        {/* */}
        <div className="flex items-center gap-4">
          <button className="relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <select className="text-sm border-0 bg-transparent text-gray-600">
            <option>En</option>
            <option>Ru</option>
          </select>
          <button className="w-8 h-8 bg-indigo-900 rounded-full flex items-center justify-center text-white">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Page Header */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            {breadcrumbs && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                {breadcrumbs.map((crumb, index) => (
                  <span key={index} className="flex items-center gap-2">
                    {index > 0 && <span>/</span>}
                    <span>{crumb.label}</span>
                  </span>
                ))}
              </div>
            )}
            <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
          </div>
          {action}
        </div>
      </div>
    </div>
  )
}
