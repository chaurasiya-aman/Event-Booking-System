import Input from '../common/Input'
import Select from '../common/Select'
import { eventCategories } from '../../utils/constants'
import { getTodayDateInputValue } from '../../utils/formatDate'

function EventFilters({ filters, onChange, onReset }) {
  const set = (field, value) => onChange({ ...filters, [field]: value })
  return (
    <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Select
          label="Category"
          name="category"
          value={filters.category}
          onChange={(event) => set('category', event.target.value)}
          placeholder="All categories"
          options={eventCategories.map((category) => ({ value: category, label: category }))}
        />
        <Input label="Venue" name="venue" value={filters.venue} onChange={(event) => set('venue', event.target.value)} placeholder="Any venue" />
        <Input label="Date" name="date" type="date" min={getTodayDateInputValue()} value={filters.date} onChange={(event) => set('date', event.target.value)} />
        <Select
          label="Price range"
          name="price"
          value={filters.price}
          onChange={(event) => set('price', event.target.value)}
          placeholder="Any price"
          options={[
            { value: 'under-1000', label: 'Under ₹1,000' },
            { value: '1000-2000', label: '₹1,000 – ₹2,000' },
            { value: 'over-2000', label: 'Over ₹2,000' },
          ]}
        />
        <Select
          label="Sort by"
          name="sort"
          value={filters.sort}
          onChange={(event) => set('sort', event.target.value)}
          options={[
            { value: 'soonest', label: 'Soonest first' },
            { value: 'price-low', label: 'Price: low to high' },
            { value: 'price-high', label: 'Price: high to low' },
            { value: 'popular', label: 'Most popular' },
          ]}
        />
      </div>
      <button type="button" onClick={onReset} className="mt-4 text-sm font-semibold text-primary hover:text-secondary">
        Clear all filters
      </button>
    </div>
  )
}

export default EventFilters
