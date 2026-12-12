import { NavLink } from 'react-router-dom'
import { CalendarPlus, LayoutDashboard, LogOut, TicketCheck, Tickets } from 'lucide-react'

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/events', label: 'Manage Events', icon: Tickets },
  { to: '/admin/events/create', label: 'Create Event', icon: CalendarPlus },
  { to: '/admin/bookings', label: 'Bookings', icon: TicketCheck },
]

function AdminSidebar({ open = false, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/35 lg:hidden"
          aria-label="Close sidebar"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-white transition-transform lg:static lg:z-auto lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[72px] items-center border-b border-border px-6">
          <NavLink to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <Tickets className="h-5 w-5" />
            </span>
            <span className="text-xl font-bold text-main-text">Evently</span>
          </NavLink>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Admin navigation">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold ${
                    isActive ? 'bg-indigo-50 text-primary' : 'text-muted-text hover:bg-slate-50 hover:text-main-text'
                  }`
                }
              >
                <Icon className="h-4.5 w-4.5" />
                {link.label}
              </NavLink>
            )
          })}
        </nav>
        <div className="border-t border-border p-3">
          <NavLink to="/" className="flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-muted-text hover:bg-red-50 hover:text-danger">
            <LogOut className="h-4.5 w-4.5" />
            Logout
          </NavLink>
        </div>
      </aside>
    </>
  )
}

export default AdminSidebar
