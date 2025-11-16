import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const isAuth = useAppSelector(s => s.auth.isAuthenticated)
  const location = useLocation()
  if (!isAuth) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}