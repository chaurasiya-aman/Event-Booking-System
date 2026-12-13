
import { useEffect, useState } from 'react'
import Input from '../common/Input'
import Select from '../common/Select'
import Textarea from '../common/Textarea'
import Button from '../common/Button'
import { eventCategories } from '../../utils/constants'
import { getTodayDateInputValue } from '../../utils/formatDate'

const emptyEvent = {
  name: '',
  code: '',
  category: '',
  description: '',
  venue: '',
  location: '',
  date: '',
  time: '',
  price: '',
  totalSeats: '',
  image: '',
}

function EventForm({ initialEvent, onCancel, onSubmit }) {
  const [form, setForm] = useState(emptyEvent)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (initialEvent) {
      setForm({
        ...emptyEvent,
        ...initialEvent,
        price: String(initialEvent.price ?? ''),
        totalSeats: String(initialEvent.totalSeats ?? ''),
      })
    } else {
      setForm(emptyEvent)
    }
  }, [initialEvent])

  const setField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))

    setErrors((current) => ({
      ...current,
      [field]: '',
    }))
  }

  const submit = async (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Event name is required.'
    if (!form.code.trim()) nextErrors.code = 'Event code is required.'
    if (!form.category) nextErrors.category = 'Select a category.'
    if (!form.description.trim()) nextErrors.description = 'Description is required.'
    if (!form.venue.trim()) nextErrors.venue = 'Venue is required.'
    if (!form.date) nextErrors.date = 'Event date is required.'
    if (!form.time) nextErrors.time = 'Event time is required.'

    const price = Number(form.price)
    const totalSeats = Number(form.totalSeats)

    if (form.price === '' || !Number.isFinite(price) || price < 0) {
      nextErrors.price = 'Enter a valid ticket price.'
    }

    if (
      form.totalSeats === '' ||
      !Number.isInteger(totalSeats) ||
      totalSeats < 1
    ) {
      nextErrors.totalSeats = 'Enter at least 1 seat.'
    }

    setErrors(nextErrors)
    setSubmitError('')

    if (Object.keys(nextErrors).length > 0) return

    try {
      setLoading(true)

      await onSubmit({
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        category: form.category,
        description: form.description.trim(),
        venue: form.venue.trim(),
        location: form.location.trim(),
        date: form.date,
        time: form.time,
        price,
        totalSeats,
        image: form.image.trim(),
      })
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
        error.message ||
        'Unable to save the event. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Input
          label="Event name"
          name="name"
          value={form.name}
          onChange={(event) => setField('name', event.target.value)}
          error={errors.name}
          placeholder="e.g. Indie Music Night"
        />

        <Input
          label="Event code"
          name="code"
          value={form.code}
          onChange={(event) => setField('code', event.target.value)}
          error={errors.code}
          placeholder="EVT-MUSIC-101"
        />

        <Select
          label="Category"
          name="category"
          value={form.category}
          onChange={(event) => setField('category', event.target.value)}
          error={errors.category}
          placeholder="Select category"
          options={eventCategories.map((category) => ({
            value: category,
            label: category,
          }))}
        />

        <Input
          label="Venue"
          name="venue"
          value={form.venue}
          onChange={(event) => setField('venue', event.target.value)}
          error={errors.venue}
          placeholder="Event venue"
        />

        <Input
          label="Location"
          name="location"
          value={form.location || ''}
          onChange={(event) => setField('location', event.target.value)}
          placeholder="City, state"
        />

        <Input
          label="Event date"
          name="date"
          type="date"
          min={getTodayDateInputValue()}
          value={form.date}
          onChange={(event) => setField('date', event.target.value)}
          error={errors.date}
        />

        <Input
          label="Event time"
          name="time"
          type="time"
          value={form.time}
          onChange={(event) => setField('time', event.target.value)}
          error={errors.time}
        />

        <Input
          label="Ticket price (₹)"
          name="price"
          type="number"
          min="0"
          step="1"
          value={form.price}
          onChange={(event) => setField('price', event.target.value)}
          error={errors.price}
          placeholder="1499"
        />

        <Input
          label="Total seats"
          name="totalSeats"
          type="number"
          min="1"
          step="1"
          value={form.totalSeats}
          onChange={(event) => setField('totalSeats', event.target.value)}
          error={errors.totalSeats}
          placeholder="300"
        />

        <Input
          label="Event image URL"
          name="image"
          type="url"
          value={form.image || ''}
          onChange={(event) => setField('image', event.target.value)}
          placeholder="https://..."
          className="md:col-span-2"
        />

        <Textarea
          label="Description"
          name="description"
          value={form.description}
          onChange={(event) => setField('description', event.target.value)}
          error={errors.description}
          placeholder="Describe the event..."
          className="md:col-span-2"
        />
      </div>

      {submitError && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">
          {submitError}
        </p>
      )}

      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>

        <Button type="submit" loading={loading} disabled={loading}>
          {initialEvent ? 'Save changes' : 'Create event'}
        </Button>
      </div>
    </form>
  )
}

export default EventForm
