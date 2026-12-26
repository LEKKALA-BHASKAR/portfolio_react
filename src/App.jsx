/* eslint-disable react/prop-types -- Internal components render static, locally defined portfolio data. */
import { useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiArrowRight, FiCheckCircle, FiCode, FiCommand, FiCpu, FiDatabase, FiExternalLink, FiFileText, FiGithub, FiLayers, FiLinkedin, FiMail, FiMapPin, FiMenu, FiX } from 'react-icons/fi'
import { profile, experience, projects, skillGroups, credentials } from './data/portfolio'

const navigation = [
  ['Work', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['About', '#about'],
]
const skillIcons = { code: FiCode, ai: FiCpu, data: FiDatabase }

function ExternalLink({ href, children, className, ...props }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const progressRef = useRef(null)

  useEffect(() => {
    let frame = 0
    let current = ''
    const update = () => {
      frame = 0
      const pageHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const progress = pageHeight ? Math.max(0, Math.min(1, window.scrollY / pageHeight)) : 0
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + progress + ')'
      let next = ''
      for (const [, href] of navigation) {
        if (document.getElementById(href.slice(1))?.getBoundingClientRect().top <= window.innerHeight * 0.38) next = href
      }
      if (document.getElementById('contact')?.getBoundingClientRect().top <= window.innerHeight * 0.38) next = '#contact'
      if (current !== next) { current = next; setActive(next) }
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="shell nav-shell">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label="Bhaskar Lekkala, home">
          <span className="brand-symbol">BL<span>.</span></span>
          <span className="brand-name">Bhaskar<br/><small>Software Engineer</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={href} href={href} aria-current={active === href ? 'location' : undefined}>{label}</a>)}
        </nav>
        <a className="btn nav-contact" href="#contact" aria-current={active === '#contact' ? 'location' : undefined}>Let&apos;s connect <FiArrowUpRight aria-hidden="true"/></a>
        <button className="mobile-toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <FiX/> : <FiMenu/>}
        </button>
      </div>
      {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
        {navigation.map(([label, href]) => <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}<FiArrowUpRight aria-hidden="true"/></a>)}
        <a href="#contact" onClick={() => setOpen(false)}>Let&apos;s connect<FiArrowUpRight aria-hidden="true"/></a>
      </nav>}
      <span className="scroll-progress" ref={progressRef} aria-hidden="true"/>
    </header>
  )
}

function MotionSystem() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-entered')
          reveal.unobserve(entry.target)
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
    const observe = node => {
      if (node.nodeType !== 1) return
      if (node.matches('[data-reveal]:not(.reveal-entered)')) reveal.observe(node)
      node.querySelectorAll('[data-reveal]:not(.reveal-entered)').forEach(element => reveal.observe(element))
    }
    const main = document.getElementById('main-content')
    if (!main) { reveal.disconnect(); return }
    observe(main)
    // Filter changes and expanded credentials create new content; they must remain visible
    // even if animations or IntersectionObserver are unavailable.
    const mutations = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) observe(node)
        for (const node of record.removedNodes) {
          if (node.nodeType === 1) {
            if (node.matches('[data-reveal]')) reveal.unobserve(node)
            node.querySelectorAll('[data-reveal]').forEach(element => reveal.unobserve(element))
          }
        }
      }
    })
    mutations.observe(main, { childList: true, subtree: true })
    return () => { mutations.disconnect(); reveal.disconnect() }
  }, [])
  return null
}

function Hero() {
  return (
    <section className="shell hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/> FULL-STACK · COMPUTER VISION · APPLIED AI</div>
        <h1 id="hero-title" aria-label="Bhaskar Lekkala"><span className="hero-line"><span className="hero-line-inner">Bhaskar</span></span><span className="hero-line"><span className="hero-line-inner">Lekkala<span className="name-dot">.</span></span></span></h1>
        <p className="hero-role">Software Engineer<span className="hero-role-mark" aria-hidden="true"/></p>
        <p className="hero-description">I build reliable software for the real world, from full-stack applications to computer vision and intelligent AI workflows.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">Explore my work <FiArrowDown aria-hidden="true"/></a>
          <ExternalLink className="btn btn-outline" href={profile.linkedin}>LinkedIn <FiArrowUpRight aria-hidden="true"/></ExternalLink>
        </div>
        <div className="hero-meta">
          <span><FiMapPin aria-hidden="true"/> {profile.location}</span>
          <span className="meta-divider"/>
          <ExternalLink href={profile.github}><FiGithub aria-hidden="true"/> GitHub <FiArrowUpRight aria-hidden="true"/></ExternalLink>
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait-aura" aria-hidden="true"><span/><span/><span/></div>
        <div className="portrait-panel">
          <div className="portrait-top"><span>ENGINEER PROFILE</span><span>BL / 01</span></div>
          <span className="portrait-orbit orbit-one" aria-hidden="true"/>
          <span className="portrait-orbit orbit-two" aria-hidden="true"/>
          <span className="portrait-spark spark-one" aria-hidden="true"/>
          <span className="portrait-spark spark-two" aria-hidden="true"/>
          <span className="portrait-spark spark-three" aria-hidden="true"/>
          <div className="portrait-frame">
            <img src="/img/linkedin-profile.jpg" alt="Portrait of Bhaskar Lekkala" width="400" height="400"/>
          </div>
          <div className="portrait-caption"><div><span className="portrait-caption-name">Bhaskar Lekkala</span><span className="portrait-caption-role">Software Engineer · Hyderabad</span></div><FiArrowUpRight aria-hidden="true"/></div>
        </div>
        <div className="portrait-note"><FiCommand aria-hidden="true"/><span>Build thoughtfully.<br/><strong>Ship reliably.</strong></span></div>
      </div>
      <div className="hero-index" aria-hidden="true">PORTFOLIO / {new Date().getFullYear()}</div>
    </section>
  )
}

function FocusStrip() {
  const focus = [
    { icon: FiCode, number: '01', title: 'Full-stack engineering', text: 'Interfaces, APIs & systems' },
    { icon: FiCpu, number: '02', title: 'Applied artificial intelligence', text: 'Vision, LLMs & automation' },
    { icon: FiLayers, number: '03', title: 'Production delivery', text: 'Deployment & reliability' },
  ]
  return (
    <div className="focus-strip">
      <div className="shell focus-grid">
        {focus.map(({icon: Icon, number, title, text}) => <div className="focus-item" data-reveal key={number}><span className="focus-icon"><Icon aria-hidden="true"/></span><div><span className="focus-title">{title}</span><span className="focus-text">{text}</span></div><span className="focus-number">{number}</span></div>)}
      </div>
    </div>
  )
}

function SectionHeader({ number, label, title, description }) {
  return (
    <div className="section-header" data-reveal>
      <div><p className="section-kicker"><span>{number} /</span> {label}</p><h2>{title}</h2></div>
      {description && <p className="section-intro">{description}</p>}
    </div>
  )
}

function Tags({ tags = [] }) {
  return <ul className="tags" aria-label="Technologies">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
}

function Diagram({ variant }) {
  if (variant === 'automation') return <div className="diagram diagram-automation" aria-hidden="true">
    <div className="diagram-label">INTELLIGENT WORKFLOW</div>
    <div className="flow"><div className="flow-node"><FiMail/><span>Inbox</span></div><FiArrowRight className="flow-arrow"/><div className="flow-node flow-node-active"><FiCpu/><span>AI</span></div><FiArrowRight className="flow-arrow"/><div className="flow-node"><FiCheckCircle/><span>Review</span></div></div>
    <div className="diagram-footer"><span className="micro-dot"/> RAG + OCR + Routing</div>
  </div>
  if (variant === 'vision') return <div className="diagram diagram-vision" aria-hidden="true">
    <div className="diagram-label">REAL-TIME INFERENCE</div>
    <div className="vision-screen"><div className="scanline"/><span className="target target-one"><span>Object 01</span></span><span className="target target-two"><span>Object 02</span></span><span className="target target-three"><span>Object 03</span></span><div className="vision-grid"/></div>
    <div className="diagram-footer"><span className="micro-dot"/> Detection + tracking</div>
  </div>
  if (variant === 'document') return <div className="diagram diagram-document" aria-hidden="true">
    <div className="diagram-label">DOCUMENT INTELLIGENCE</div>
    <div className="document-flow"><div className="paper"><FiFileText/><i/><i/><i/></div><FiArrowRight className="flow-arrow"/><div className="extraction"><code>EN · HI · TE</code><i/><i/><i/></div></div>
    <div className="diagram-footer"><span className="micro-dot"/> Extract + organize</div>
  </div>
  return <div className={'diagram diagram-web diagram-'+variant} aria-hidden="true">
    <div className="diagram-label">WEB APPLICATION</div>
    <div className="mock-window"><div className="mock-bar"><i/><i/><i/></div><div className="mock-body"><span/><div><i/><i/><i/></div></div></div>
    <div className="diagram-footer"><span className="micro-dot"/> Responsive interface</div>
  </div>
}

function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <article className="project-card" data-reveal>
      <div className="project-image">
        {project.image && !imageFailed ? <img src={project.image} alt={'Screenshot of ' + project.title} loading="lazy" onError={() => setImageFailed(true)}/> : <Diagram variant={project.visual}/>}
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-copy">
        <p className="project-type"><span>{project.category}</span> · {project.type}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.summary}</p>
        <Tags tags={project.tags}/>
        {(project.live || project.github) ? <div className="project-actions">
          {project.live && <ExternalLink href={project.live}>Live site <FiArrowUpRight aria-hidden="true"/></ExternalLink>}
          {project.github && <ExternalLink href={project.github}><FiGithub aria-hidden="true"/> Source <FiArrowUpRight aria-hidden="true"/></ExternalLink>}
        </div> : <p className="project-note"><FiCheckCircle aria-hidden="true"/> Work experience · conceptual illustration</p>}
      </div>
    </article>
  )
}

function Work() {
  const filters = ['Featured', 'All work', 'Applied AI', 'Web & apps']
  const [filter, setFilter] = useState('Featured')
  const filtered = projects.filter(project => filter === 'All work' || (filter === 'Featured' ? project.featured : project.category === filter))
  return (
    <section className="section shell" id="projects" aria-label="Selected projects">
      <SectionHeader number="01" label="SELECTED WORK" title="Projects with purpose." description="A selection of professional case studies and public projects across software engineering, applied AI, and product development."/>
      <div className="filter-row" data-reveal>
        <div className="filters" role="group" aria-label="Filter projects">{filters.map(value => <button key={value} type="button" aria-pressed={filter === value} className={filter === value ? 'filter active' : 'filter'} onClick={() => setFilter(value)}>{value}</button>)}</div>
        <span className="filter-count" role="status" aria-live="polite">{filtered.length} / {projects.length} projects</span>
      </div>
      <div className="project-grid" key={filter}>{filtered.map((project, index) => <ProjectCard project={project} index={index} key={project.title}/>)}</div>
      <div className="work-bottom" data-reveal>
        <ExternalLink href={profile.github} className="btn btn-outline"><FiGithub aria-hidden="true"/> Explore GitHub <FiArrowUpRight aria-hidden="true"/></ExternalLink>
        {filter !== 'All work' && <button type="button" className="text-button" onClick={() => setFilter('All work')}>View all {projects.length} projects <FiArrowRight aria-hidden="true"/></button>}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="shell section dark-section">
        <SectionHeader number="02" label="CAREER JOURNEY" title="Built through experience." description="From hands-on internships to production software engineering, with a focus on the systems behind useful products."/>
        <div className="timeline">
          {experience.map((item, index) => <article className="timeline-item" data-reveal key={item.role}>
            <div className="timeline-meta"><span className={'timeline-marker '+(index===0?'current':'')}/><span className="timeline-period">{item.period || item.type}</span>{item.period && <span className="timeline-type">{item.type}</span>}</div>
            <div className="timeline-card">
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p>{item.description}</p>
              {item.points && <ul className="experience-points">{item.points.map(point => <li key={point}>{point}</li>)}</ul>}
              {item.skills && <Tags tags={item.skills}/>}
              {item.link && <ExternalLink href={item.link} className="timeline-link">View Weborium <FiArrowUpRight aria-hidden="true"/></ExternalLink>}
              {item.links && <div className="timeline-links">{item.links.map(link=><ExternalLink className="timeline-link" href={link.href} key={link.href}>{link.label}<FiArrowUpRight aria-hidden="true"/></ExternalLink>)}</div>}
            </div>
          </article>)}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="shell section" id="skills">
      <SectionHeader number="03" label="TECHNICAL TOOLKIT" title="A practical engineering stack." description="Tools I use to build solutions from the user interface and API layer to intelligent processing and deployment."/>
      <div className="skill-grid">
        {skillGroups.map(group => {const Icon = skillIcons[group.icon];return <article className="skill-card" data-reveal key={group.title}><div className="skill-icon"><Icon aria-hidden="true"/></div><h3>{group.title}</h3><Tags tags={group.skills}/></article>})}
      </div>
    </section>
  )
}

function About() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? credentials : credentials.slice(0, 4)
  return (
    <section className="section about-section" id="about">
      <div className="shell">
        <SectionHeader number="04" label="A LITTLE MORE ABOUT ME" title="Always building, always learning."/>
        <div className="about-grid">
          <div className="about-card" data-reveal>
            <p className="about-label">INTRODUCTION</p>
            <p className="about-lead">I&apos;m Bhaskar, a software engineer based in Hyderabad.</p>
            <p>I&apos;m interested in solving real problems with software, especially where reliable engineering intersects with applied AI. I enjoy working across the entire product lifecycle: understanding requirements, designing interfaces, building backends, integrating intelligence, and deploying dependable systems.</p>
            <div className="education">
              <div className="education-mark"><FiCommand aria-hidden="true"/></div>
              <div><h3>B.Tech · Computer Science and Engineering</h3><p>Annamacharya Institute of Technology &amp; Sciences, Tirupati</p><p className="education-year">Graduated in 2026 · CGPA 8.04/10</p></div>
            </div>
            <div className="achievement"><FiCheckCircle aria-hidden="true"/><p>1st place in college Java and Python programming contests. Problem Solver of the Year (2024, 2025).</p></div>
          </div>
          <div className="credential-card" id="certifications" data-reveal>
            <div className="credential-heading"><p className="about-label">CONTINUOUS LEARNING</p><h3>Certifications</h3></div>
            <div className="credential-list">
              {visible.map(credential => <ExternalLink className="credential-row" data-reveal href={credential.href} key={credential.title}><span><strong>{credential.title}</strong><small>{credential.issuer} · {credential.date}</small></span><FiExternalLink aria-hidden="true"/></ExternalLink>)}
            </div>
            <button className="text-button credential-more" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>{showAll ? 'Show fewer certifications' : 'View all certifications'} <FiArrowDown className={showAll ? 'rotated' : ''} aria-hidden="true"/></button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="shell contact-shell" data-reveal>
        <div className="contact-kicker"><span/> 05 / CONTACT</div>
        <h2>Let&apos;s build something<br/>that <em>matters.</em></h2>
        <p>I&apos;m interested in meaningful engineering work and new opportunities in software development and applied AI.</p>
        <div className="contact-actions">
          <a className="btn contact-primary" href={profile.email}><FiMail aria-hidden="true"/> Email me <FiArrowUpRight aria-hidden="true"/></a>
          <ExternalLink className="btn contact-secondary" href={profile.linkedin}><FiLinkedin aria-hidden="true"/> LinkedIn <FiArrowUpRight aria-hidden="true"/></ExternalLink>
          <ExternalLink className="btn contact-secondary" href={profile.github}><FiGithub aria-hidden="true"/> GitHub <FiArrowUpRight aria-hidden="true"/></ExternalLink>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-shell">
        <a className="brand" href="#top" aria-label="Back to top"><span className="brand-symbol">BL<span>.</span></span><span className="brand-name">{profile.name}<br/><small>Software Engineer</small></span></a>
        <p>© {new Date().getFullYear()} Bhaskar Lekkala. Built with care.</p>
        <div className="footer-social"><ExternalLink href={profile.instagram}>Instagram<FiArrowUpRight aria-hidden="true"/></ExternalLink><ExternalLink href={profile.twitter}>X<FiArrowUpRight aria-hidden="true"/></ExternalLink></div>
      </div>
    </footer>
  )
}

export default function App() {
  return <><MotionSystem/><Navigation/><main id="main-content"><Hero/><FocusStrip/><Work/><Experience/><Skills/><About/><Contact/></main><Footer/></>
}
