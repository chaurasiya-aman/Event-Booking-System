import { useEffect, useState } from 'react'
import Modal from '../common/Modal'
import Input from '../common/Input'
import Button from '../common/Button'

function AddSeatsModal({ open, event, onClose, onConfirm }) {
  const [seats, setSeats] = useState('10')
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setSeats('10')
      setError('')
    }
  }, [open])

  const submit = () => {
    const value = Number(seats)
    if (!Number.isInteger(value) || value < 1) {
      setError('Enter a whole number of at least 1.')
      return
    }
    onConfirm(value)
  }

  return (
    <Modal open={open} onClose={onClose} title="Add seats" description={event ? `${event.name} currently has ${event.availableSeats} seats available.` : ''} size="sm">
      <Input label="Additional seats" name="seats" type="number" min="1" step="1" value={seats} onChange={(valueEvent) => setSeats(valueEvent.target.value)} error={error} />
      <div className="mt-5 flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={submit}>Add seats</Button>
      </div>
    </Modal>
  )
}

export default AddSeatsModal
