import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, CalendarCheck, Sparkles } from 'lucide-react'
import EventSearch from '../components/events/EventSearch'
import CategoryCard from '../components/events/CategoryCard'
import EventGrid from '../components/events/EventGrid'
import Button from '../components/common/Button'
import { useEventStore } from '../context/EventContext'
import { eventCategories } from '../utils/constants'

function HomePage() {
  const navigate = useNavigate()
  const { events } = useEventStore()
  const featured = events.filter((event) => event.featured)

  const submitSearch = (query) => {
    navigate(`/explore${query ? `?q=${encodeURIComponent(query)}` : ''}`)
  }

  return (
    <>
      <section className="overflow-hidden border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-slate-50 px-3 py-1.5 text-xs font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Curated experiences near you
            </div>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-main-text sm:text-5xl lg:text-6xl">
              Discover Events. <span className="text-primary">Create Memories.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-text sm:text-lg">
              From live concerts to tech conferences, find experiences worth remembering.
            </p>
            <div className="mt-8 max-w-2xl">
              <EventSearch onSubmit={submitSearch} />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-main-text">Popular:</span>
              {['Music', 'Technology', 'Business'].map((category) => (
                <Link key={category} to={`/explore?category=${encodeURIComponent(category)}`} className="rounded-full border border-border px-3 py-1.5 text-muted-text hover:border-primary hover:text-primary">
                  {category}
                </Link>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -right-12 -top-10 h-72 w-72 rounded-full bg-indigo-100" />
            <div className="relative ml-auto grid w-[88%] grid-cols-2 gap-4">
              {events.slice(0, 3).map((event, index) => (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className={`overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-xl ${
                    index === 0 ? 'col-span-2 h-64' : 'h-44'
                  } ${index === 2 ? 'mt-[-36px]' : ''}`}
                >
                  <img src={event.image} alt="" className="h-full w-full object-cover" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-primary">Browse by interest</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-main-text sm:text-3xl">Explore categories</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {eventCategories.map((category) => (
            <CategoryCard
              key={category}
              name={category}
              count={events.filter((event) => event.category === category).length}
              onClick={() => navigate(`/explore?category=${encodeURIComponent(category)}`)}
            />
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-primary">Handpicked for you</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-main-text sm:text-3xl">Featured events</h2>
            </div>
            <Link to="/explore" className="hidden items-center gap-2 text-sm font-bold text-primary sm:flex">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <EventGrid events={featured} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-sm font-bold text-primary">Coming soon</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-main-text sm:text-3xl">Upcoming events</h2>
        </div>
        <EventGrid events={events.filter((event) => !event.featured)} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-main-text px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="absolute right-0 top-0 h-44 w-44 translate-x-1/3 -translate-y-1/3 rounded-full border-[30px] border-primary/30" />
          <div className="relative max-w-xl">
            <CalendarCheck className="h-8 w-8 text-[#A9A5FF]" />
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">There is always something worth experiencing.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">Explore upcoming events and secure your tickets before they are gone.</p>
            <Link to="/explore"><Button className="mt-6">Explore all events</Button></Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
