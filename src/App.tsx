import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleDot,
  Copy,
  Crosshair,
  FileSearch,
  Fingerprint,
  Github,
  GraduationCap,
  Linkedin,
  LockKeyhole,
  Mail,
  Menu,
  Radar,
  Send,
  ShieldCheck,
  Terminal,
  UserRoundSearch,
  X,
} from 'lucide-react'
import { capabilities, learningQueue, profile } from './profile'
const NeuralThreatNetwork = lazy(() => import('./components/NeuralThreatNetwork'))

const navItems = [
  { label: 'Investigations', href: '#investigations' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
]

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function BrandMark() {
  return (
    <a className="brand" href="#top" aria-label="Kise, back to top">
      <span className="brand-mark" aria-hidden="true">K</span>
      <span className="brand-copy">
        <strong>{profile.name}</strong>
        <span>Defensive security</span>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="site-header">
      <div className="nav-shell">
        <BrandMark />
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
            Start a conversation <ArrowDownRight size={16} />
          </a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy" data-reveal>
        <div className="eyebrow">
          <span className="pulse-dot" />
          SOC candidate profile // 001
        </div>
        <h1>
          Seeing Beyond the Surface
          <span> of Cyber Threats</span>
        </h1>
        <p className="hero-lede">
          I&apos;m {profile.name}, an emerging blue-team analyst learning to detect threats,
          investigate security events, and turn technical evidence into decisive action.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#investigations">
            Explore my investigations <ArrowRight size={18} />
          </a>
          <a className="button button-secondary" href="#contact">
            Let&apos;s connect
          </a>
        </div>
        <div className="hero-proof" aria-label="Profile highlights">
          <div>
            <Award size={18} />
            <span><strong>Google certified</strong>Cybersecurity foundations</span>
          </div>
          <div>
            <Crosshair size={18} />
            <span><strong>Blue team focused</strong>Detection & response</span>
          </div>
          <div>
            <Terminal size={18} />
            <span><strong>Active learner</strong>Hack The Box</span>
          </div>
        </div>
      </div>

      <div className="hero-visual" data-reveal>
        <div className="visual-grid" />
        <div className="avatar-frame">
          <div className="corner corner-tl" />
          <div className="corner corner-tr" />
          <div className="avatar-status"><span /> Analyst online</div>
          <img
            src="/kise-avatar.png"
            alt="Anime-style portrait of Kise visiting a Buddhist temple"
            fetchPriority="high"
          />
          <div className="scan-line" aria-hidden="true" />
          <div className="identity-plate">
            <span>IDENTITY // {profile.name.toUpperCase()}</span>
            <strong>{profile.role}</strong>
          </div>
        </div>
        <div className="floating-chip chip-top">
          <Radar size={17} />
          <span>Monitoring</span>
          <i>ACTIVE</i>
        </div>
        <div className="floating-chip chip-bottom">
          <Fingerprint size={17} />
          <span>Trust through evidence</span>
        </div>
      </div>
    </section>
  )
}

function SignalBar() {
  return (
    <div className="signal-bar" aria-label="Areas of focus">
      <div className="signal-track">
        {[0, 1].map((repeat) => (
          <div className="signal-set" aria-hidden={repeat === 1} key={repeat}>
            <span><CircleDot /> Alert triage</span>
            <span><CircleDot /> Log analysis</span>
            <span><CircleDot /> Network defense</span>
            <span><CircleDot /> Incident reporting</span>
            <span><CircleDot /> Continuous learning</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Investigations() {
  return (
    <section className="section section-shell" id="investigations">
      <div className="section-heading" data-reveal>
        <div>
          <span className="section-kicker">01 // Investigation queue</span>
          <h2>Learning in public.<br />Evidence over claims.</h2>
        </div>
        <p>
          This portfolio will grow through documented labs. Every future case file will show the signal,
          the investigation path, the evidence, and a clear recommendation.
        </p>
      </div>

      <div className="case-grid">
        {learningQueue.map((item, index) => (
          <article className={`case-card tone-${item.tone}`} data-reveal key={item.id}>
            <div className="case-topline">
              <span>{item.id}</span>
              <span className="case-status"><i /> {item.status}</span>
            </div>
            <div className="case-icon" aria-hidden="true">
              {index === 0 ? <FileSearch /> : index === 1 ? <Radar /> : <LockKeyhole />}
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="case-tags">
              {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="case-footer">
              <span>Case file coming soon</span>
              <ArrowDownRight size={18} />
            </div>
          </article>
        ))}
      </div>

      <div className="integrity-note" data-reveal>
        <ShieldCheck size={23} />
        <div>
          <strong>Built on honest evidence</strong>
          <span>No inflated experience. No fictional client results. Lab work is labeled clearly and sensitive data stays private.</span>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  return (
    <section className="section capabilities-section" id="capabilities">
      <div className="section-shell">
        <div className="section-heading compact" data-reveal>
          <div>
            <span className="section-kicker">02 // Analyst mindset</span>
            <h2>How I approach<br />the signal.</h2>
          </div>
          <p>Tools change. A disciplined investigation process transfers across environments.</p>
        </div>
        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability-row" data-reveal key={item.number}>
              <span className="capability-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="capability-tools">
                {item.tools.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
              <ChevronRight className="capability-arrow" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section section-shell about-section" id="about">
      <div className="about-main" data-reveal>
        <span className="section-kicker">03 // Current trajectory</span>
        <h2>Curious by nature.<br />Defensive by choice.</h2>
        <div className="about-copy">
          <p>
            I&apos;m building my career around the blue-team side of cybersecurity: understanding what
            happened, separating noise from meaningful signals, and helping teams respond with confidence.
          </p>
          <p>
            My foundation comes from the Google Cybersecurity Professional Certificate. I&apos;m now moving
            from structured learning into practical labs on Hack The Box—documenting the process as I go.
          </p>
        </div>
      </div>
      <aside className="credential-card" data-reveal aria-label="Credential">
        <div className="credential-head">
          <GraduationCap />
          <span>Verified foundation</span>
        </div>
        <div className="credential-body">
          <span>Professional certificate</span>
          <h3>{profile.credential}</h3>
          <p>Security operations · Networks · Linux · SQL · Incident response</p>
        </div>
        <div className="credential-footer">
          <span><Check size={15} /> Completed</span>
          <span>Coursera / Google</span>
        </div>
      </aside>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const timeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (data.get('website')) return

    setSubmitState('sending')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          interest: data.get('interest'),
          message: data.get('message'),
          _subject: `New portfolio inquiry: ${data.get('interest')}`,
          _template: 'table',
        }),
      })

      if (!response.ok) throw new Error('Submission failed')

      setSubmitState('success')
      form.reset()
    } catch {
      setSubmitState('error')
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-grid">
        <div className="contact-copy" data-reveal>
          <span className="section-kicker">04 // Open channel</span>
          <h2>Let&apos;s make the<br />next signal count.</h2>
          <p>
            I&apos;m open to junior cybersecurity opportunities, mentorship, and carefully scoped freelance conversations.
          </p>
          <div className="contact-routes">
            <div>
              <BriefcaseBusiness />
              <span><strong>For hiring teams</strong>Junior analyst & SOC opportunities</span>
            </div>
            <div>
              <UserRoundSearch />
              <span><strong>For clients</strong>Security documentation & posture discussions</span>
            </div>
          </div>
          <button className="copy-email" type="button" onClick={copyEmail}>
            <span><Mail size={17} /> {profile.email}</span>
            <span>{copied ? <Check size={17} /> : <Copy size={17} />} {copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} data-reveal>
          <div className="form-heading">
            <span>SECURE_MESSAGE</span>
            <span><i /> Channel ready</span>
          </div>
          <label>
            Your name
            <input name="name" type="text" placeholder="Jane Smith" autoComplete="name" required />
          </label>
          <label>
            Email address
            <input name="email" type="email" placeholder="jane@company.com" autoComplete="email" required />
          </label>
          <label>
            I&apos;m reaching out about
            <select name="interest" defaultValue="Hiring">
              <option>Hiring</option>
              <option>Freelance project</option>
              <option>Mentorship</option>
              <option>Something else</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Tell me a little about the opportunity…" rows={4} required />
          </label>
          <input
            className="honeypot"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <button
            className="button button-primary form-submit"
            type="submit"
            disabled={submitState === 'sending'}
          >
            {submitState === 'sending' ? 'Sending securely…' : submitState === 'success' ? 'Message sent' : 'Send message'}
            {submitState === 'success' ? <Check size={18} /> : <Send size={18} />}
          </button>
          <div className="form-feedback" aria-live="polite">
            {submitState === 'success' && <p className="feedback-success">Message received. I&apos;ll get back to you soon.</p>}
            {submitState === 'error' && <p className="feedback-error">The message couldn&apos;t be sent. Please email me directly instead.</p>}
          </div>
          <p>Delivered through FormSubmit. Please don&apos;t include passwords or sensitive information.</p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <BrandMark />
        <p>Designed for clarity. Built for the next investigation.</p>
        <div className="socials" aria-label="Social links">
          <a href="#contact" aria-label="GitHub profile placeholder"><Github /></a>
          <a href="#contact" aria-label="LinkedIn profile placeholder"><Linkedin /></a>
        </div>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <Suspense fallback={null}>
        <NeuralThreatNetwork className="portfolio-threat-background" />
      </Suspense>
      <Header />
      <main id="main-content">
        <Hero />
        <SignalBar />
        <Investigations />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
