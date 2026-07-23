'use client'

import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Menu, X } from 'lucide-react'

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const currentModule = pathname.split('/')[2] || 'general'
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-background md:flex-row flex-col">
      {/* Mobile sidebar toggle button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-primary hover:bg-primary/90 text-white"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar - Hidden on mobile by default */}
      <div
        className={`fixed md:static inset-y-0 left-0 w-64 md:w-64 bg-background transform transition-transform duration-300 ease-in-out z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <Sidebar currentModule={currentModule} />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden w-full md:w-auto pt-16 md:pt-0">
        {children}
      </main>
    </div>
  )
}
