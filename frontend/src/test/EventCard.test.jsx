import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import EventCard from '../components/events/EventCard'

describe('EventCard', () => {
  it('renders event information and its details link', () => {
    render(
      <MemoryRouter>
        <EventCard event={{
          id: 'evt-test',
          name: 'Test Music Night',
          category: 'Music',
          date: '2999-01-16',
          time: '18:30',
          venue: 'Test Arena',
          location: 'Mumbai',
          price: 1499,
          availableSeats: 42,
          image: 'https://example.com/event.jpg',
        }} />
      </MemoryRouter>,
    )

    expect(screen.getByText('Test Music Night')).toBeInTheDocument()
    expect(screen.getByText('Music')).toBeInTheDocument()
    expect(screen.getByText('Upcoming')).toBeInTheDocument()
    expect(screen.getByText(/42 seats available/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View details' })).toHaveAttribute('href', '/events/evt-test')
  })

  it('fades past events and displays an unavailable badge', () => {
    render(
      <MemoryRouter>
        <EventCard event={{
          id: 'evt-past',
          name: 'Past Music Night',
          category: 'Music',
          date: '2020-01-16',
          time: '18:30',
          venue: 'Test Arena',
          location: 'Mumbai',
          price: 1499,
          availableSeats: 42,
          image: 'https://example.com/event.jpg',
        }} />
      </MemoryRouter>,
    )

    expect(screen.getByText('Event passed')).toBeInTheDocument()
    expect(screen.getByText('Ticket sales closed')).toBeInTheDocument()
    expect(screen.getByText('Ticket sales closed').closest('.p-5')).toHaveClass('opacity-65')
  })
})
