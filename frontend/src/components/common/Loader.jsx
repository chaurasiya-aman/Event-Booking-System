import { LoaderCircle } from 'lucide-react'

function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm font-semibold text-muted-text" role="status">
      <LoaderCircle className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
      {label}
    </div>
  )
}

export default Loader
