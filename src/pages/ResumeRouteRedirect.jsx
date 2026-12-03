import { Navigate } from 'react-router-dom'

export default function ResumeRouteRedirect() {
  return <Navigate to="/" replace state={{ openResume: true }} />
}
