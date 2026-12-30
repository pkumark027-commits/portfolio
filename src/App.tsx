import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  GitBranch,
  BriefcaseBusiness,
  Mail,
  Moon,
  Sun,
} from 'lucide-react'
import { portfolio } from './data/portfolio'

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const copyEmail = async () => {
    if (!portfolio.social.email) return
    await navigator.clipboard.writeText(portfolio.social.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    ...(portfolio.experience.length ? [{ label: 'Experience', id: 'experience' }] : []),
    { label: 'Education', id: 'education' },
    ...(portfolio.social.email || portfolio.social.linkedin || portfolio.social.github
      ? [{ label: 'Contact', id: 'contact' }]
      : []),
  ]

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--background)] focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
        <nav
          className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-between px-5"
          aria-label="Primary navigation"
        >
          <a href="#main" className="text-base font-bold tracking-tight" aria-label={`${portfolio.name} home`}>
            {portfolio.name}
          </a>

          <div className="hidden items-center gap-5 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <a
              href={portfolio.resumeUrl}
              download
              className="hidden rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 sm:inline-flex"
            >
              Resume
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="mx-auto max-w-[1100px] px-5 py-16 sm:py-20 lg:grid lg:grid-cols-[1fr_280px] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {portfolio.role}
            </p>
            <h1 className="max-w-[760px] text-4xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              {portfolio.name}
            </h1>
            <p className="mt-5 max-w-[680px] text-lg leading-8 text-[var(--muted)] sm:text-xl">
              {portfolio.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                View Projects
                <ArrowRight size={17} />
              </a>
              <a
                href={portfolio.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-5 py-3 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>
            {(portfolio.social.github || portfolio.social.linkedin) && (
              <div className="mt-6 flex gap-2" aria-label="Social profiles">
                {portfolio.social.github && (
                  <a
                    href={portfolio.social.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    aria-label="GitHub"
                  >
                    <GitBranch size={18} />
                  </a>
                )}
                {portfolio.social.linkedin && (
                  <a
                    href={portfolio.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    aria-label="LinkedIn"
                  >
                    <BriefcaseBusiness size={18} />
                  </a>
                )}
              </div>
            )}
          </div>

          <img
            src="/profile.png"
            alt={`${portfolio.name}, software developer`}
            className="mt-10 hidden aspect-square w-full rounded-lg object-cover lg:block"
          />
        </section>

        <section id="about" className="border-y border-[var(--border)]">
          <div className="mx-auto max-w-[1100px] px-5 py-16 sm:py-20">
            <p className="section-label">About</p>
            <p className="mt-5 max-w-[760px] text-lg leading-8 text-[var(--muted)]">
              {portfolio.about}
            </p>
          </div>
        </section>

        {portfolio.skills.length > 0 && (
          <section id="skills" className="mx-auto max-w-[1100px] px-5 py-16 sm:py-20">
            <p className="section-label">Skills</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.skills.map((group) => (
                <div key={group.label}>
                  <h2 className="text-sm font-bold">{group.label}</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--muted)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {portfolio.projects.length > 0 && (
          <section id="projects" className="border-y border-[var(--border)]">
            <div className="mx-auto max-w-[1100px] px-5 py-16 sm:py-20">
              <p className="section-label">Projects</p>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {portfolio.projects.map((project) => (
                  <article
                    key={project.name}
                    className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
                  >
                    <img
                      src={project.image}
                      alt={`Screenshot of ${project.name}`}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                    <div className="p-5 sm:p-6">
                      <h2 className="text-xl font-bold">{project.name}</h2>
                      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{project.description}</p>
                      <dl className="mt-5 space-y-4 text-sm">
                        <div>
                          <dt className="font-bold">Problem</dt>
                          <dd className="mt-1 leading-6 text-[var(--muted)]">{project.problem}</dd>
                        </div>
                        <div>
                          <dt className="font-bold">Contribution</dt>
                          <dd className="mt-1 leading-6 text-[var(--muted)]">{project.contribution}</dd>
                        </div>
                        {project.result && (
                          <div>
                            <dt className="font-bold">Result</dt>
                            <dd className="mt-1 leading-6 text-[var(--muted)]">{project.result}</dd>
                          </div>
                        )}
                      </dl>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      {(project.liveUrl || project.githubUrl) && (
                        <div className="mt-6 flex gap-4">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm font-bold text-[var(--accent)] hover:underline"
                            >
                              Live
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm font-bold text-[var(--accent)] hover:underline"
                            >
                              Code
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {portfolio.experience.length > 0 && (
          <section id="experience" className="mx-auto max-w-[1100px] px-5 py-16 sm:py-20">
            <p className="section-label">Experience</p>
            <div className="mt-8 space-y-6">
              {portfolio.experience.map((item) => (
                <article key={`${item.company}-${item.role}`} className="border-l-2 border-[var(--accent)] pl-5">
                  <h2 className="font-bold">{item.role}</h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.company} · {item.dates}</p>
                  <p className="mt-3 max-w-[760px] leading-7 text-[var(--muted)]">{item.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {portfolio.education.length > 0 && (
          <section id="education" className="border-y border-[var(--border)]">
            <div className="mx-auto max-w-[1100px] px-5 py-16 sm:py-20">
              <p className="section-label">Education &amp; Certifications</p>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  {portfolio.education.map((item) => (
                    <article key={`${item.degree}-${item.college}`}>
                      <h2 className="font-bold">{item.degree}</h2>
                      <p className="mt-1 text-sm text-[var(--muted)]">{item.college}</p>
                      {(item.year || item.score) && (
                        <p className="mt-2 text-sm text-[var(--muted)]">
                          {[item.year, item.score].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
                {portfolio.certifications.length > 0 && (
                  <div>
                    <h2 className="text-sm font-bold">Certifications</h2>
                    <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                      {portfolio.certifications.map((certificate) => (
                        <li key={certificate}>{certificate}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {(portfolio.social.email || portfolio.social.linkedin || portfolio.social.github) && (
          <section id="contact" className="mx-auto max-w-[1100px] px-5 py-16 sm:py-20">
            <p className="section-label">Contact</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {portfolio.social.email && (
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${portfolio.social.email}`}
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Mail size={17} />
                    {portfolio.social.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                  </button>
                </div>
              )}
              {portfolio.social.linkedin && (
                <a
                  href={portfolio.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <BriefcaseBusiness size={17} />
                  LinkedIn
                </a>
              )}
              {portfolio.social.github && (
                <a
                  href={portfolio.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <GitBranch size={17} />
                  GitHub
                </a>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-5 py-6 text-sm text-[var(--muted)]">
          <p>{portfolio.name}</p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </footer>

      <style>{`
        .section-label {
          font-size: 0.875rem;
          line-height: 1.25rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent);
        }
      `}</style>
    </>
  )
}

export default App
