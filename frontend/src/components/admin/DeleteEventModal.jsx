import ConfirmationDialog from '../common/ConfirmationDialog'

function DeleteEventModal({ open, event, onClose, onConfirm }) {
  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      danger
      title="Delete event?"
      description={event ? `${event.name} will be removed from the event catalogue.` : ''}
      confirmLabel="Delete event"
    />
  )
}

export default DeleteEventModal
