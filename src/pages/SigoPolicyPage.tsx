import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SeoHead } from '../components/marketing/SeoHead'

type SigoPolicyPageProps = {
  title: string
  eyebrow: string
  description: string
  path: string
  updated?: string
  children: ReactNode
}

export function SigoPolicyPage({
  title,
  eyebrow,
  description,
  path,
  updated = 'December 11, 2026',
  children,
}: SigoPolicyPageProps) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SeoHead title={`${title} | Sigo`} description={description} path={path} />
      <div className="mx-auto max-w-3xl space-y-8 px-6 py-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
          <Link className="font-medium text-indigo-600 hover:text-indigo-700" to="/">
            LitxTech
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="font-medium text-indigo-600 hover:text-indigo-700" to="/sigo">
            Sigo
          </Link>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </div>

        <header className="space-y-3 border-b border-gray-200 pb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Sigo Legal Center</p>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-sm text-gray-500">Last updated: {updated}</p>
        </header>

        <div className="space-y-8">{children}</div>

        <footer className="space-y-4 border-t border-gray-200 pt-6 text-sm text-gray-600">
          <p>
            Data controller: <strong>LitxTech LLC</strong>, Wyoming, United States.
          </p>
          <p>
            Contact:{' '}
            <a className="font-medium text-indigo-600 hover:text-indigo-700" href="mailto:support@litxtech.com">
              support@litxtech.com
            </a>
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="hover:text-gray-900" to="/sigo">
              Overview
            </Link>
            <Link className="hover:text-gray-900" to="/sigo/privacy">
              Privacy Policy
            </Link>
            <Link className="hover:text-gray-900" to="/sigo/terms">
              Terms of Service
            </Link>
            <Link className="hover:text-gray-900" to="/sigo/child-safety">
              Child Safety
            </Link>
            <Link className="hover:text-gray-900" to="/sigo/delete-account">
              Delete Account
            </Link>
          </nav>
        </footer>
      </div>
    </div>
  )
}

export function SigoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <div className="space-y-3 text-gray-700">{children}</div>
    </section>
  )
}
