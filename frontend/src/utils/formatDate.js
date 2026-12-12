
export function formatDate(date, options = {}) {
  if (!date) return ''

  const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(date)

  const parsed = isDateOnly
    ? new Date(`${date}T00:00:00`)
    : new Date(date)

  if (Number.isNaN(parsed.getTime())) return ''

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(parsed)
}

export function getTodayDateInputValue() {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

export function isEventPast(date, time, now = new Date()) {
  return getEventTimingStatus(date, time, now) === 'past'
}

export function getEventTimingStatus(date, time, now = new Date()) {
  if (!date || !time) return 'upcoming'
  const eventDateTime = new Date(`${date}T${time}`)
  if (Number.isNaN(eventDateTime.getTime())) return 'upcoming'
  if (eventDateTime <= now) return 'past'
  return eventDateTime.toDateString() === now.toDateString() ? 'today' : 'upcoming'
}

export function formatTime(time) {
  if (!time) return ''
  const [hours, minutes] = time.split(':')
  const date = new Date()
  date.setHours(Number(hours), Number(minutes))
  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}
