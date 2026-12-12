import { Route, Routes } from 'react-router-dom'
import CustomerLayout from '../components/layout/CustomerLayout'
import AdminLayout from '../components/layout/AdminLayout'
import ScrollToTop from '../components/layout/ScrollToTop'
import ProtectedRoute from '../components/common/ProtectedRoute'
import HomePage from '../pages/HomePage'
import ExploreEventsPage from '../pages/ExploreEventsPage'
import EventDetailsPage from '../pages/EventDetailsPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import MyBookingsPage from '../pages/MyBookingsPage'
import AdminDashboardPage from '../pages/AdminDashboardPage'
import EventManagementPage from '../pages/EventManagementPage'
import CreateEventPage from '../pages/CreateEventPage'
import EditEventPage from '../pages/EditEventPage'
import AdminBookingsPage from '../pages/AdminBookingsPage'
import NotFoundPage from '../pages/NotFoundPage'

function AppRoutes() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<CustomerLayout />}>
          <Route index element={<HomePage />} />

          <Route path="/explore" element={<ExploreEventsPage />} />

          <Route
            path="/events/:eventId"
            element={<EventDetailsPage />}
          />

          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />

          <Route path="events" element={<EventManagementPage />} />

          <Route path="events/create" element={<CreateEventPage />} />

          <Route
            path="events/:eventId/edit"
            element={<EditEventPage />}
          />

          <Route path="bookings" element={<AdminBookingsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default AppRoutes
