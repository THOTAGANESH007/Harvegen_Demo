import Link from 'next/link'
import Logo from './Logo'

const columns = [
  {
    title: 'Learn',
    links: [
      { label: 'Tutorials', href: '/tutorials' },
      { label: 'Articles', href: '/articles' },
      { label: 'Microcontrollers', href: '/microcontrollers' },
      { label: 'Resources', href: '/resources' },
    ],
  },
  {
    title: 'Build',
    links: [
      { label: 'All projects', href: '/projects' },
      { label: 'Beginner projects', href: '/projects?level=beginner' },
      { label: 'Advanced projects', href: '/projects?level=advanced' },
      { label: 'STM32 simulator', href: '/simulator' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/about#contact' },
      { label: 'Your profile', href: '/profile' },
    ],
  },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-200 bg-ink-50/60">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 md:pb-10 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              Practical embedded systems education — tutorials, real projects and an in-browser STM32 simulator,
              written by engineers.
            </p>
            <a
              href="mailto:info@harvegen.com"
              className="mt-5 inline-flex text-sm font-medium text-ink-700 underline-offset-4 hover:text-ink-900 hover:underline"
            >
              info@harvegen.com
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-ink-900">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-ink-500 transition-colors hover:text-ink-900">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-200 pt-6 text-sm text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Harvegen. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            Made in India for engineers everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
