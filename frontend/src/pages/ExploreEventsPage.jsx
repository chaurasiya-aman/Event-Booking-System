import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import EventSearch from '../components/events/EventSearch'
import EventFilters from '../components/events/EventFilters'
import EventGrid from '../components/events/EventGrid'
import EmptyState from '../components/common/EmptyState'
import { useEventStore } from '../context/EventContext'
import { isEventPast } from '../utils/formatDate'

const defaultFilters = { category: '', venue: '', date: '', price: '', sort: 'soonest' }

function ExploreEventsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { events } = useEventStore()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [filters, setFilters] = useState({
    ...defaultFilters,
    category: searchParams.get('category') || '',
  })

  const filtered = useMemo(() => {
    const result = events.filter((event) => {
      const matchesQuery = !query || `${event.name} ${event.category} ${event.venue}`.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = !filters.category || event.category === filters.category
      const matchesVenue = !filters.venue || event.venue.toLowerCase().includes(filters.venue.toLowerCase())
      const matchesDate = !filters.date || event.date === filters.date
      const matchesPrice =
        !filters.price ||
        (filters.price === 'under-1000' && event.price < 1000) ||
        (filters.price === '1000-2000' && event.price >= 1000 && event.price <= 2000) ||
        (filters.price === 'over-2000' && event.price > 2000)
      return matchesQuery && matchesCategory && matchesVenue && matchesDate && matchesPrice
    })

    if (filters.sort === 'price-low') return [...result].sort((a, b) => a.price - b.price)
    if (filters.sort === 'price-high') return [...result].sort((a, b) => b.price - a.price)
    if (filters.sort === 'popular') return [...result].sort((a, b) => b.availableSeats - a.availableSeats)
    const now = new Date()
    return [...result].sort((a, b) => {
      const aPast = isEventPast(a.date, a.time, now)
      const bPast = isEventPast(b.date, b.time, now)
      if (aPast !== bPast) return aPast ? 1 : -1
      return `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)
    })
  }, [events, query, filters])

  const submitSearch = (value) => {
    setQuery(value)
    setSearchParams(value ? { q: value } : {})
  }

  const resetFilters = () => {
    setFilters(defaultFilters)
    setQuery('')
    setSearchParams({})
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Find your experience"
        title="Explore Events"
        description="Search, filter, and discover events that match your interests."
        actions={<span className="text-sm text-muted-text">{filtered.length} events found</span>}
      />
      <EventSearch value={query} onSubmit={submitSearch} />
      <div className="mt-5">
        <EventFilters filters={filters} onChange={setFilters} onReset={resetFilters} />
      </div>
      <div className="mt-7">
        {filtered.length ? (
          <EventGrid events={filtered} />
        ) : (
          <EmptyState title="No events found" description="Try changing your search or clearing the filters." actionLabel="Clear filters" onAction={resetFilters} />
        )}
      </div>
    </div>
  )
}

export default ExploreEventsPage
