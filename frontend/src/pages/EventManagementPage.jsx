import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import Select from '../components/common/Select'
import EventTable from '../components/admin/EventTable'
import DeleteEventModal from '../components/admin/DeleteEventModal'
import AddSeatsModal from '../components/admin/AddSeatsModal'
import EmptyState from '../components/common/EmptyState'
import { useEventStore } from '../context/EventContext'
import { eventCategories } from '../utils/constants'

function EventManagementPage() {
  const { events, deleteEvent, addSeats } = useEventStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [seatTarget, setSeatTarget] = useState(null)

  const filtered = useMemo(
    () =>
      events.filter(
        (event) =>
          (!query || `${event.name} ${event.code} ${event.venue}`.toLowerCase().includes(query.toLowerCase())) &&
          (!category || event.category === category),
      ),
    [events, query, category],
  )

  return (
    <div>
      <PageHeader
        eyebrow="Catalogue"
        title="Manage Events"
        description="Search, update, add seats, or remove events."
        actions={<Link to="/admin/events/create"><Button><Plus className="h-4 w-4" />Create event</Button></Link>}
      />
      <div className="mb-5 grid gap-4 rounded-2xl border border-border bg-white p-4 sm:grid-cols-[1fr_220px]">
        <Input label="Search" name="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, code, or venue" />
        <Select label="Category" name="category" value={category} onChange={(event) => setCategory(event.target.value)} placeholder="All categories" options={eventCategories.map((item) => ({ value: item, label: item }))} />
      </div>
      {filtered.length ? (
        <EventTable
          events={filtered}
          onDelete={setDeleteTarget}
          onAddSeats={setSeatTarget}
        />
      ) : (
        <EmptyState title="No events match" description="Try clearing the search or category filter." actionLabel="Clear filters" onAction={() => { setQuery(''); setCategory('') }} />
      )}
      <DeleteEventModal
        open={Boolean(deleteTarget)}
        event={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteEvent(deleteTarget.id)
          setDeleteTarget(null)
        }}
      />
      <AddSeatsModal
        open={Boolean(seatTarget)}
        event={seatTarget}
        onClose={() => setSeatTarget(null)}
        onConfirm={(seats) => {
          addSeats(seatTarget.id, seats)
          setSeatTarget(null)
        }}
      />
    </div>
  )
}

export default EventManagementPage
