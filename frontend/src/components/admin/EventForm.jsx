import { useState } from 'react'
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

function EventForm({ initialEvent, onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    initialEvent
      ? {
          ...initialEvent,
          code: initialEvent.code,
          price: String(initialEvent.price),
          totalSeats: String(initialEvent.totalSeats),
        }
      : emptyEvent,
  )
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Event name is required.'
    if (!form.code.trim()) nextErrors.code = 'Event code is required.'
    if (!form.category) nextErrors.category = 'Select a category.'
    if (!form.description.trim()) nextErrors.description = 'Description is required.'
    if (!form.venue.trim()) nextErrors.venue = 'Venue is required.'
    if (!form.date) nextErrors.date = 'Event date is required.'
    if (!form.time) nextErrors.time = 'Event time is required.'
    if (!Number(form.price) || Number(form.price) < 0) nextErrors.price = 'Enter a valid ticket price.'
    if (!Number.isInteger(Number(form.totalSeats)) || Number(form.totalSeats) < 1) nextErrors.totalSeats = 'Enter at least 1 seat.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    window.setTimeout(() => {
      onSubmit({
        ...form,
        price: Number(form.price),
        totalSeats: Number(form.totalSeats),
        availableSeats: initialEvent
          ? Math.max(initialEvent.availableSeats, Number(form.totalSeats) - (initialEvent.totalSeats - initialEvent.availableSeats))
          : Number(form.totalSeats),
        image: form.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
      })
      setLoading(false)
    }, 400)
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-7">
      <div className="grid gap-5 md:grid-cols-2">
        <Input label="Event name" name="name" value={form.name} onChange={(event) => setField('name', event.target.value)} error={errors.name} placeholder="e.g. Indie Music Night" />
        <Input label="Event code" name="code" value={form.code} onChange={(event) => setField('code', event.target.value)} error={errors.code} placeholder="EVT-MUSIC-101" />
        <Select label="Category" name="category" value={form.category} onChange={(event) => setField('category', event.target.value)} error={errors.category} placeholder="Select category" options={eventCategories.map((category) => ({ value: category, label: category }))} />
        <Input label="Venue" name="venue" value={form.venue} onChange={(event) => setField('venue', event.target.value)} error={errors.venue} placeholder="Event venue" />
        <Input label="Location" name="location" value={form.location || ''} onChange={(event) => setField('location', event.target.value)} placeholder="City, state" />
        <Input label="Event date" name="date" type="date" min={getTodayDateInputValue()} value={form.date} onChange={(event) => setField('date', event.target.value)} error={errors.date} />
        <Input label="Event time" name="time" type="time" value={form.time} onChange={(event) => setField('time', event.target.value)} error={errors.time} />
        <Input label="Ticket price (₹)" name="price" type="number" min="0" step="1" value={form.price} onChange={(event) => setField('price', event.target.value)} error={errors.price} placeholder="1499" />
        <Input label="Total seats" name="totalSeats" type="number" min="1" step="1" value={form.totalSeats} onChange={(event) => setField('totalSeats', event.target.value)} error={errors.totalSeats} placeholder="300" />
        <Input label="Event image URL" name="image" type="url" value={form.image || ''} onChange={(event) => setField('image', event.target.value)} placeholder="https://..." className="md:col-span-2" />
        <Textarea label="Description" name="description" value={form.description} onChange={(event) => setField('description', event.target.value)} error={errors.description} placeholder="Describe the event..." className="md:col-span-2" />
      </div>
      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>Cancel</Button>
        <Button type="submit" loading={loading}>{initialEvent ? 'Save changes' : 'Create event'}</Button>
      </div>
    </form>
  )
}

export default EventForm
