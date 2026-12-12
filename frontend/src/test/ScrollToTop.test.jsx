import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Link } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ScrollToTop from '../components/layout/ScrollToTop'

describe('ScrollToTop', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('scrolls to the top when the route changes', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    render(
      <MemoryRouter initialEntries={['/explore']}>
        <ScrollToTop />
        <Link to="/events/evt-101">Open event</Link>
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'Open event' }))

    expect(scrollTo).toHaveBeenNthCalledWith(2, 0, 0)
  })
})
