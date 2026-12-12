import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import EventForm from '../components/admin/EventForm'
import EmptyState from '../components/common/EmptyState'
import { useEventStore } from '../context/EventContext'

function EditEventPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const { events, updateEvent } = useEventStore()
  const event = events.find((item) => item.id === eventId)

  if (!event) {
    return <EmptyState title="Event not found" description="The event may have been deleted." actionLabel="Back to events" onAction={() => navigate('/admin/events')} />
  }

  return (
    <div>
      <PageHeader eyebrow="Catalogue" title="Edit Event" description={`Update details for ${event.name}.`} />
      <EventForm
        initialEvent={event}
        onCancel={() => navigate('/admin/events')}
        onSubmit={(updates) => {
          updateEvent(event.id, updates)
          navigate('/admin/events')
        }}
      />
    </div>
  )
}

export default EditEventPage
