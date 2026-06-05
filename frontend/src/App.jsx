import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { RequireAuth, RequireAdmin, RedirectIfLoggedIn } from './components/ProtectedRoute'
import Login       from './pages/Login'
import Dashboard   from './pages/Dashboard'
import ReportDetail from './pages/ReportDetail'
import UserSubmit  from './pages/UserSubmit'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/login" element={
          <RedirectIfLoggedIn><Login /></RedirectIfLoggedIn>
        } />

        {/* Admin only */}
        <Route path="/" element={
          <RequireAdmin><Dashboard /></RequireAdmin>
        } />
        <Route path="/report/:id" element={
          <RequireAdmin><ReportDetail /></RequireAdmin>
        } />

        {/* Authenticated users */}
        <Route path="/submit" element={
          <RequireAuth><UserSubmit /></RequireAuth>
        } />

        {/* Fallback */}
        <Route path="*" element={<RedirectIfLoggedIn><Login /></RedirectIfLoggedIn>} />
      </Routes>
    </AuthProvider>
  )
}
