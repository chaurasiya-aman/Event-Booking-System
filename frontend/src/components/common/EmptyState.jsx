import { CalendarX } from 'lucide-react'
import Button from './Button'

function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-primary">
        <CalendarX className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-lg font-bold text-main-text">{title}</h2>
      {description && <p className="mx-auto mt-2 max-w-md text-sm text-muted-text">{description}</p>}
      {actionLabel && onAction && (
        <Button className="mt-5" onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  )
}

export default EmptyState
