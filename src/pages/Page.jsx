import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'

export default function Page({ title, description }) {
  return (
    <section className="placeholder-page" aria-labelledby="page-title">
      <PageHeading title={title}>{description}</PageHeading>
      <p className="phase-note">This page is a navigation placeholder for Phase 1.</p>
      <Link className="text-link" to="/">Return to Home</Link>
    </section>
  )
}
