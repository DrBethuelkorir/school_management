import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center text-center px-4">
      <div>
        <p className="text-6xl font-bold text-brand-600">404</p>
        <p className="mt-3 text-lg text-muted">This page doesn't exist.</p>
        <Link to="/" className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-2.5 font-medium text-white hover:bg-brand-700">
          Back home
        </Link>
      </div>
    </div>
  )
}