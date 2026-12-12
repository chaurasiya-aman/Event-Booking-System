import { Link } from 'react-router-dom'
import { Camera, MessageCircle, Share2, Ticket } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="text-xl font-bold text-main-text">Evently</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-text">
            Discover concerts, conferences, workshops, and experiences worth remembering.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-main-text">Discover</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-text">
            <Link to="/explore" className="hover:text-primary">Explore events</Link>
            <Link to="/bookings" className="hover:text-primary">My bookings</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-main-text">Support</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-muted-text">
            <a href="mailto:support@evently.example" className="hover:text-primary">Help center</a>
            <span>Privacy policy</span>
            <span>Terms of service</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 text-sm text-muted-text sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Evently. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:border-primary hover:text-primary" aria-label="Instagram"><Camera className="h-4 w-4" /></a>
            <a href="https://x.com/" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:border-primary hover:text-primary" aria-label="X"><MessageCircle className="h-4 w-4" /></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:border-primary hover:text-primary" aria-label="Facebook"><Share2 className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
