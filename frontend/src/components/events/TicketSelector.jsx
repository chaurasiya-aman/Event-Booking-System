import { Minus, Plus } from 'lucide-react'

function TicketSelector({ quantity, onChange, max = 10, disabled = false }) {
  const limit = Math.min(max, 10)
  return (
    <div className="inline-flex items-center rounded-xl border border-border bg-white">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        disabled={disabled || quantity <= 1}
        className="flex h-11 w-11 items-center justify-center text-muted-text disabled:opacity-40"
        aria-label="Decrease ticket quantity"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="flex h-11 min-w-12 items-center justify-center border-x border-border text-sm font-bold text-main-text" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(limit, quantity + 1))}
        disabled={disabled || quantity >= limit}
        className="flex h-11 w-11 items-center justify-center text-muted-text disabled:opacity-40"
        aria-label="Increase ticket quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}

export default TicketSelector
