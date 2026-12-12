import { Search } from 'lucide-react'
import { useState } from 'react'
import Button from '../common/Button'

function EventSearch({ value = '', onSubmit }) {
  const [search, setSearch] = useState(value)
  return (
    <form
      className="flex w-full flex-col gap-2 rounded-2xl border border-border bg-white p-2 shadow-lg shadow-slate-200/60 transition-[border-color,box-shadow] focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(search)
      }}
    >
      <label className="flex h-12 flex-1 items-center gap-3 px-3">
        <Search className="h-5 w-5 shrink-0 text-muted-text" />
        <span className="sr-only">Search events</span>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search events, artists, or venues"
          className="event-search-input min-w-0 flex-1 border-0 bg-transparent text-sm text-main-text outline-none placeholder:text-slate-400 focus:outline-none focus-visible:outline-none"
        />
      </label>
      <Button type="submit" size="lg" className="sm:w-32">Search</Button>
    </form>
  )
}

export default EventSearch
