import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import EventForm from '../components/admin/EventForm'
import { useEventStore } from '../context/EventContext'

function CreateEventPage() {
  const navigate = useNavigate()
  const { addEvent } = useEventStore()

  return (
    <div>
      <PageHeader eyebrow="Catalogue" title="Create Event" description="Publish a new experience to the Evently catalogue." />
      <EventForm
        onCancel={() => navigate('/admin/events')}
        onSubmit={(event) => {
          addEvent({ ...event, featured: false })
          navigate('/admin/events')
        }}
      />
    </div>
  )
}

export default CreateEventPage
