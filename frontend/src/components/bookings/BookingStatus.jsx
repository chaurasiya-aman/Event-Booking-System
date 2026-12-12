import Badge from '../common/Badge'

function BookingStatus({ status }) {
  return (
    <Badge tone={status === 'confirmed' ? 'success' : 'neutral'}>
      {status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
    </Badge>
  )
}

export default BookingStatus
