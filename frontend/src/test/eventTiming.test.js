import { describe, expect, it } from 'vitest'
import { getEventTimingStatus } from '../utils/formatDate'

describe('getEventTimingStatus', () => {
  it('marks a future event today as happening today', () => {
    const now = new Date(2026, 11, 11, 10, 0)

    expect(getEventTimingStatus('2026-12-11', '19:00', now)).toBe('today')
  })
})
