import { useNavigate } from 'react-router-dom'
import EmptyState from '../components/common/EmptyState'

function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <EmptyState title="Page not found" description="The page you requested does not exist or may have moved." actionLabel="Return home" onAction={() => navigate('/')} />
    </div>
  )
}

export default NotFoundPage
