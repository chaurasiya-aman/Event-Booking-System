import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import EventSearch from '../components/events/EventSearch'

describe('EventSearch', () => {
  it('highlights the search bar without showing an inner input outline', () => {
    render(<EventSearch onSubmit={vi.fn()} />)
    const input = screen.getByRole('textbox', { name: 'Search events' })

    fireEvent.focus(input)

    expect(input).toHaveClass('event-search-input')
    expect(input).toHaveClass('focus-visible:outline-none')
    expect(input.closest('form')).toHaveClass('focus-within:border-primary', 'focus-within:ring-4')
  })
})
