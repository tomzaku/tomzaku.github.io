import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import './App.css'
import { APPS } from './data'
import type { AppInfo, Feature } from './data'

const HeroScene = lazy(() => import('./HeroScene'))

function SparklesIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      <path d="M20 2v4" />
      <path d="M22 4h-4" />
      <circle cx="4" cy="20" r="2" />
    </svg>
  )
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  )
}

const accentStyle = (app: AppInfo) => ({ '--accent': app.accent }) as CSSProperties

/** Adds `is-visible` to every `.reveal` element as it scrolls into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Which app section is currently on screen, for the sticky quick-nav. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const sections = APPS.map((a) => document.getElementById(a.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return active
}

function tilt(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`)
  el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
  el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
}

function untilt(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}

function BrowserFrame({ src, alt, domain, eager }: { src: string; alt: string; domain: string; eager?: boolean }) {
  return (
    <div className="browser" onPointerMove={tilt} onPointerLeave={untilt}>
      <div className="browser-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>{domain}</em>
      </div>
      <div className="browser-shot">
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <div className="browser-shine" aria-hidden="true" />
      </div>
    </div>
  )
}

function FeatureRow({ app, feature, index }: { app: AppInfo; feature: Feature; index: number }) {
  return (
    <article className={`feature reveal${feature.wide ? ' feature--wide' : ''}${index % 2 ? ' feature--flip' : ''}`}>
      <div className="feature-media">
        <BrowserFrame src={feature.image} alt={`${app.name}: ${feature.title}`} domain={app.domain} />
      </div>
      <div className="feature-copy">
        <span className="feature-index">{String(index + 1).padStart(2, '0')}</span>
        <h3>{feature.title}</h3>
        <p>{feature.body}</p>
        {feature.tags && (
          <ul className="chips">
            {feature.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

function AppSection({ app, index }: { app: AppInfo; index: number }) {
  return (
    <section id={app.id} className="app-section" style={accentStyle(app)} aria-labelledby={`${app.id}-title`}>
      <div className="app-glow" aria-hidden="true" />
      <header className="app-head">
        <div className="app-head-copy reveal">
          <span className="app-number">
            {String(index + 1).padStart(2, '0')} / {String(APPS.length).padStart(2, '0')}
          </span>
          <h2 id={`${app.id}-title`}>{app.name}</h2>
          <p className="app-tagline">{app.tagline}</p>
          <p className="app-ai">
            <SparklesIcon /> {app.aiFeature}
          </p>
          <div className="app-actions">
            <a className="btn btn--accent" href={app.href} target="_blank" rel="noreferrer">
              Open {app.name} <ArrowUpRightIcon />
            </a>
            <span className="app-domain">{app.domain}</span>
          </div>
          <ul className="chips chips--soft">
            {app.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <div className="app-cover reveal">
          <BrowserFrame src={app.cover} alt={`Screenshot of ${app.name}`} domain={app.domain} />
        </div>
      </header>

      <div className="features">
        {app.features.map((f, i) => (
          <FeatureRow key={f.title} app={app} feature={f} index={i} />
        ))}
      </div>

      {app.gallery && (
        <div className="gallery reveal" aria-label={app.gallery.title}>
          <div className="gallery-head">
            <h3>{app.gallery.title}</h3>
            <p>{app.gallery.body}</p>
          </div>
          <div className="marquee">
            <div className="marquee-track">
              {[...app.gallery.items, ...app.gallery.items].map((g, i) => (
                <figure key={i} className="marquee-item" aria-hidden={i >= app.gallery!.items.length}>
                  <img src={g.image} alt={i < app.gallery!.items.length ? `${app.name}: ${g.label}` : ''} loading="lazy" />
                  <figcaption>{g.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  const active = useActiveSection()
  const rootRef = useRef<HTMLElement>(null)
  useReveal()

  useEffect(() => {
    let raf2 = 0
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setIsLoaded(true))
    })
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
    }
  }, [])

  // React renders after the browser tries to follow #hash, so do it ourselves
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const target = id ? document.getElementById(id) : null
    if (!target) return
    target.scrollIntoView()
    // images above the target load in and push it down: keep it in place for a moment
    const ro = new ResizeObserver(() => target.scrollIntoView())
    ro.observe(document.body)
    const stop = () => ro.disconnect()
    const timer = window.setTimeout(stop, 2500)
    window.addEventListener('wheel', stop, { once: true })
    window.addEventListener('touchstart', stop, { once: true })
    return () => {
      window.clearTimeout(timer)
      stop()
    }
  }, [])

  useEffect(() => {
    const el = rootRef.current
    const onMove = (e: MouseEvent) => {
      el?.style.setProperty('--pointer-x', `${e.clientX}px`)
      el?.style.setProperty('--pointer-y', `${e.clientY}px`)
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const goTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }, [])

  return (
    <main ref={rootRef} className={`portfolio${isLoaded ? ' is-loaded' : ''}`}>
      <div className="intro-curtain" aria-hidden="true">
        <span>TRI / TOM</span>
      </div>
      <div className="pointer-glow" aria-hidden="true" />

      <nav className="topbar" aria-label="Apps">
        <a className="wordmark" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label="Back to top">
          T<span>&bull;</span>T
        </a>
        <div className="quick-nav">
          {APPS.map((app) => (
            <a
              key={app.id}
              href={`#${app.id}`}
              className={`quick-pill${active === app.id ? ' is-active' : ''}`}
              style={accentStyle(app)}
              onClick={(e) => {
                e.preventDefault()
                goTo(app.id)
              }}
            >
              <i aria-hidden="true" />
              <span className="pill-long">{app.name}</span>
              <span className="pill-short">{app.short ?? app.name}</span>
            </a>
          ))}
        </div>
        <span className="edition">PORTFOLIO / 2026</span>
        <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </nav>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <Suspense fallback={null}>
          <HeroScene onSelect={goTo} />
        </Suspense>
        <div className="hero-copy">
          <p className="hero-kicker">
            <SparklesIcon /> Hello, I&apos;m
          </p>
          <h1 id="hero-title">
            Tri <em>(Tom)</em>
          </h1>
          <p className="intro-copy">
            I build playful apps for learning, habits and craft. Here are five of them, each with a little AI inside.
          </p>
          <p className="hero-hint">Drag, scroll or click a screen to jump in.</p>
        </div>

        <div className="quick-actions">
          {APPS.map((app, i) => (
            <a
              key={app.id}
              href={`#${app.id}`}
              className="quick-card"
              style={accentStyle(app)}
              onClick={(e) => {
                e.preventDefault()
                goTo(app.id)
              }}
            >
              <img src={app.cover} alt="" loading="eager" />
              <span className="quick-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="quick-text">
                <strong>{app.name}</strong>
                <small>{app.features.length} features</small>
              </span>
              <svg className="quick-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </a>
          ))}
        </div>
      </section>

      {APPS.map((app, i) => (
        <AppSection key={app.id} app={app} index={i} />
      ))}

      <footer className="footer">
        <div className="footer-cta reveal">
          <h2>
            Five ideas,
            <br />
            always evolving.
          </h2>
          <div className="footer-links">
            {APPS.map((app) => (
              <a key={app.id} className="btn btn--ghost" style={accentStyle(app)} href={app.href} target="_blank" rel="noreferrer">
                {app.name} <ArrowUpRightIcon />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-meta">
          <span>Frontend &middot; Product &middot; Play</span>
          <span>Tri (Tom) &middot; 2026</span>
        </div>
      </footer>
    </main>
  )
}

export default App
