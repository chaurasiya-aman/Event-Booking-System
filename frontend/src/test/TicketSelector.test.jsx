import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import TicketSelector from '../components/events/TicketSelector'

function SelectorHarness() {
  const [quantity, setQuantity] = useState(1)
  return <TicketSelector quantity={quantity} onChange={setQuantity} max={3} />
}

describe('TicketSelector', () => {
  it('increments and decrements ticket quantity within limits', () => {
    render(<SelectorHarness />)
    expect(screen.getByText('1')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Increase ticket quantity' }))
    expect(screen.getByText('2')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Decrease ticket quantity' }))
    expect(screen.getByText('1')).toBeInTheDocument()
  })
})
