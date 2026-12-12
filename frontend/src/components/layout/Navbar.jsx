
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Search, Ticket, UserRound, X } from 'lucide-react'
import Button from '../common/Button'
import { useAuth } from '../../hooks/useAuth'

const customerLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Events' },
  { to: '/bookings', label: 'My Bookings' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const { user, isAuthenticated, logout } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setProfileOpen(false)
      setMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Evently home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
            <Ticket className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight text-main-text">Evently</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {customerLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-semibold ${
                  isActive ? 'text-primary' : 'text-muted-text hover:text-main-text'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/explore"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-text hover:bg-slate-100"
            aria-label="Search events"
          >
            <Search className="h-5 w-5" />
          </Link>

          {isAuthenticated && user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin">
                  <Button variant="secondary" size="sm">Admin</Button>
                </Link>
              )}

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((current) => !current)}
                  className="flex h-10 items-center gap-2 rounded-xl border border-border px-3 text-sm font-semibold text-main-text"
                  aria-expanded={profileOpen}
                  aria-label="Open profile menu"
                >
                  <UserRound className="h-4 w-4 text-primary" />
                  <span className="max-w-24 truncate">{user.name}</span>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-12 w-48 rounded-xl border border-border bg-white p-2 shadow-xl">
                    <Link
                      to="/bookings"
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-muted-text hover:bg-slate-50 hover:text-main-text"
                    >
                      My bookings
                    </Link>

                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setProfileOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm font-semibold text-muted-text hover:bg-slate-50 hover:text-main-text"
                      >
                        Admin dashboard
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-danger hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="secondary" size="sm">Log in</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-main-text md:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-border bg-white px-4 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {customerLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-indigo-50 text-primary' : 'text-muted-text'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-4">
              {isAuthenticated && user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setMenuOpen(false)}>
                      <Button variant="secondary" className="w-full">Admin</Button>
                    </Link>
                  )}

                  <Button variant="ghost" className="w-full" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)}>
                    <Button variant="secondary" className="w-full">Log in</Button>
                  </Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)}>
                    <Button className="w-full">Register</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
