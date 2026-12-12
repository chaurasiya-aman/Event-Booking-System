import { Link } from 'react-router-dom'
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import Badge from '../common/Badge'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'

function EventTable({ events, onDelete, onAddSeats }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-[980px] w-full text-left">
          <thead className="border-b border-border bg-slate-50 text-xs font-bold uppercase tracking-wide text-muted-text">
            <tr>
              <th className="px-5 py-4">Event</th>
              <th className="px-5 py-4">Event code</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Date & venue</th>
              <th className="px-5 py-4">Price</th>
              <th className="px-5 py-4">Seats</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {events.map((event) => (
              <tr key={event.id} className="text-sm">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={event.image} alt="" className="h-12 w-12 rounded-xl object-cover" />
                    <p className="max-w-52 font-bold text-main-text">{event.name}</p>
                  </div>
                </td>
                <td className="px-5 py-4 font-semibold text-muted-text">{event.code}</td>
                <td className="px-5 py-4"><Badge tone="primary">{event.category}</Badge></td>
                <td className="px-5 py-4 text-muted-text"><p className="font-semibold text-main-text">{formatDate(event.date)}</p><p className="mt-1 text-xs">{event.venue}</p></td>
                <td className="px-5 py-4 font-bold text-main-text">{formatCurrency(event.price)}</td>
                <td className="px-5 py-4"><Badge tone={event.availableSeats ? 'success' : 'danger'}>{event.availableSeats} available</Badge></td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-1">
                    <Link to={`/events/${event.id}`} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-text hover:bg-slate-100 hover:text-primary" aria-label={`View ${event.name}`}><Eye className="h-4 w-4" /></Link>
                    <Link to={`/admin/events/${event.id}/edit`} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-text hover:bg-slate-100 hover:text-primary" aria-label={`Edit ${event.name}`}><Pencil className="h-4 w-4" /></Link>
                    <button type="button" onClick={() => onAddSeats(event)} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-text hover:bg-green-50 hover:text-success" aria-label={`Add seats to ${event.name}`}><Plus className="h-4 w-4" /></button>
                    <button type="button" onClick={() => onDelete(event)} className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-text hover:bg-red-50 hover:text-danger" aria-label={`Delete ${event.name}`}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default EventTable
