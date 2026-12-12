/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react'
import { useEvents } from '../hooks/useEvents'

export const EventContext = createContext(null)

export function EventProvider({ children }) {
  const eventStore = useEvents()
  return <EventContext.Provider value={eventStore}>{children}</EventContext.Provider>
}

export function useEventStore() {
  const context = useContext(EventContext)
  if (!context) throw new Error('useEventStore must be used inside EventProvider')
  return context
}
