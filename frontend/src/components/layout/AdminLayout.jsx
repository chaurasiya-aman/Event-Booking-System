import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu, UserRound } from 'lucide-react'
import AdminSidebar from './AdminSidebar'

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
            aria-label="Open admin navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <p className="hidden text-sm font-semibold text-muted-text sm:block">Admin workspace</p>
          <div className="ml-auto flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold text-main-text">Admin User</p>
              <p className="text-xs text-muted-text">Administrator</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-primary">
              <UserRound className="h-5 w-5" />
            </span>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
