import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import EventForm from '../components/admin/EventForm'

describe('EventForm', () => {
  it('validates required event fields', () => {
    render(<EventForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Create event' }))

    expect(screen.getByText('Event name is required.')).toBeInTheDocument()
    expect(screen.getByText('Event code is required.')).toBeInTheDocument()
    expect(screen.getByText('Select a category.')).toBeInTheDocument()
  })

  it('disables dates before today', () => {
    render(<EventForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    const today = new Date()
    const expectedMin = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

    expect(screen.getByLabelText('Event date')).toHaveAttribute('min', expectedMin)
  })
})
