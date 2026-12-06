import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaArrowRight, FaExternalLinkAlt, FaBars,
  FaCode, FaGithub, FaMoon, FaSun, FaTimes
} from 'react-icons/fa'
import './App.css'

const projects = [
  {
    number: '01',
    name: 'GLAMVYA',
    type: 'Beauty services marketplace',
    description: 'A managed beauty-booking marketplace connecting customers with verified beauty professionals. Designed around reliable booking, artist assignment, payments and a thoughtful multi-role experience.',
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    featured: true,
    category: 'PERSONAL',
    visual: 'glam',
    link: 'https://glam-marketplace-hazel.vercel.app/en'
  },
  {
    number: '02',
    name: 'ProjectFlow',
    type: 'SaaS · In development',
    category: 'WIP',
    description: 'A planned project-management SaaS for organizations, projects and tasks, with typed APIs, a relational data layer, background jobs and real-time collaboration.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Socket.IO'],
    visual: 'flow',
    link: 'https://github.com/PrateekSrivastava1996'
  },
  {
    number: '03',
    name: 'CargoRx-SCMS',
    type: 'Company work · Logistics platform',
    category: 'COMPANY',
    description: 'Contributed to a logistics supply-chain management platform, building order and trip management pages, modular React components, API integrations and real-time update improvements. Deployed the React SPA with Google Cloud Storage and a global CDN.',
    tags: ['React', 'JavaScript', 'REST APIs', 'Google Cloud Storage', 'CDN'],
    visual: 'flow',
    link: 'https://github.com/PrateekSrivastava1996'
  },
  {
    number: '04',
    name: 'TopResume.com',
    type: 'Company work · Enterprise platform',
    category: 'COMPANY',
    description: 'Worked on scalable Next.js Server and Client Components, internationalization, multi-domain routing, SEO-friendly architecture and performance improvements.',
    tags: ['Next.js', 'React', 'i18n', 'SSR', 'SEO'],
    visual: 'pdf',
    link: 'https://www.topresume.com/'
  },
  {
    number: '05',
    name: 'Scholarops.com',
    type: 'Company work · Job portal',
    category: 'COMPANY',
    description: 'Developed frontend and admin features for a Canada-focused job portal, including document verification, job status, authentication and employer/job seeker workflows.',
    tags: ['React', 'JavaScript', 'Admin UI', 'Authentication'],
    visual: 'flow',
    link: 'https://scholarops.com/'
  },
  {
    number: '06',
    name: 'BISI Blvd',
    type: 'Company work · Booking & payments',
    category: 'COMPANY',
    description: 'Built booking and payment functionality alongside an admin panel for salon users, services and business types.',
    tags: ['React', 'JavaScript', 'Booking', 'Payments'],
    visual: 'glam',
    link: 'https://github.com/PrateekSrivastava1996'
  },
]

const skillGroups = [
  { title: 'Frontend', items: ['React.js', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Redux', 'Redux Toolkit', 'Bootstrap'] },
  { title: 'Backend & data', items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'MySQL', 'PHP', 'web3.js'] },
  { title: 'Cloud & delivery', items: ['GCP', 'Google Cloud Storage', 'CDN', 'AWS S3', 'AWS EC2', 'CI/CD', 'Git & GitHub', 'SEO', 'SSR / SSG', 'i18n'] }
]

const experience = [
  { company: 'Chetu INC.', role: 'Full Stack Developer / React Developer', period: 'AUG 2023 — JUN 2026', note: 'Developed scalable React and Next.js applications, reusable interfaces, REST APIs and Express services with MongoDB. Worked with Redux Toolkit, performance optimization, API integrations, code reviews and mentoring.' },
  { company: 'NADCAB Technology', role: 'React Developer', period: 'MAY 2023 — JUL 2023', note: 'Built responsive React interfaces, integrated APIs and collaborated with the blockchain team on frontend functionality using web3.js.' },
  { company: 'Eminence Technology', role: 'Full Stack Developer / React Developer', period: 'AUG 2021 — APR 2023', note: 'Developed responsive web applications with reusable React components, frontend logic, API integration and application-level debugging across frontend and backend workflows.' },
  { company: 'Arudan Technologies Pvt. Ltd.', role: 'Full Stack Developer Trainee', period: 'JAN 2021 — JUL 2021', note: 'Completed seven months of full stack training covering HTML, CSS, JavaScript, MySQL, jQuery, Bootstrap and PHP, with hands-on web interface and database fundamentals.' }
]

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('prateek-theme') || 'dark' } catch (e) { return 'dark' }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState('ALL')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('prateek-theme', theme) } catch (e) {}
  }, [theme])

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    const revealItems = document.querySelectorAll('.section-heading, .about-story, .about-facts, .skill-group, .timeline-item, .contact-panel, .project-card, .intro-strip')
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target) } }), { threshold: 0.12 })
    revealItems.forEach((item) => revealObserver.observe(item))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => { observer.disconnect(); revealObserver.disconnect() }
  }, [])

  const visibleProjects = useMemo(() => projectFilter === 'ALL' ? projects : projects.filter((project) => project.category === projectFilter), [projectFilter])
  const closeMenu = () => setMenuOpen(false)
  const navItems = [['home', 'Home'], ['about', 'About'], ['work', 'Work'], ['experience', 'Career'], ['contact', 'Contact'], ['ai-lab', 'AI Chat']]

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Prateek Srivastava home">
          <span className="brand-mark">P<span>.</span></span>
          <span className="brand-name">PRATEEK SRIVASTAVA</span>
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={closeMenu} className={activeSection === id ? 'nav-link active' : 'nav-link'}>{label}</a>
          ))}
          <a className="nav-availability" href="#contact" onClick={closeMenu}><span /> Available for opportunities</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'} title="Toggle theme">
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
          <a className="header-cta" href="#contact">Let's talk <FaExternalLinkAlt /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <FaTimes /> : <FaBars />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> FULL STACK DEVELOPER <span className="eyebrow-dot">✳</span> INDIA</div>
            <h1>I build digital<br /><span className="headline-muted">experiences</span><br />that <span className="headline-accent">move</span><span className="headline-period">.</span></h1>
            <p className="hero-description">I'm Prateek — a full stack developer and product builder with 4.5 years of professional experience building scalable web applications and meaningful digital products. From the first interface to the systems behind it, I care about the details that make software work.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <FaArrowRight /></a>
              <a className="button button-quiet" href="#contact">Get in touch <FaExternalLinkAlt /></a>
            </div>
            <div className="hero-meta">
              <span><i className="status-dot" /> Open to the right opportunity</span>
              <span className="meta-divider" />
              <span>4.5 years · Product-minded engineering</span>
            </div>
          </div>
          <motion.div className="hero-art" aria-label="Animated code and product illustration" initial={{ opacity: 0, scale: 0.88, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1], delay: 0.2 }}>
            <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
            <div className="art-grid" />
            <div className="art-card card-back"><span className="code-dot red" /><span className="code-dot yellow" /><span className="code-dot green" /><div className="code-lines"><i /><i /><i /><i /><i /></div></div>
            <div className="art-card card-front">
              <div className="card-top"><span className="mini-avatar">PS</span><span><b>Building ideas</b><small>from concept to launch</small></span><span className="live-pill">LIVE</span></div>
              <div className="terminal-label">const mindset = {'{'}</div>
              <div className="terminal-row"><span>curiosity</span><b>true</b></div>
              <div className="terminal-row"><span>craft</span><b>high</b></div>
              <div className="terminal-row"><span>impact</span><b>always</b></div>
              <div className="terminal-label">{'}'}</div>
              <div className="terminal-footer"><span><i /> shipping thoughtful software</span><span>01 / 04</span></div>
            </div>
            <div className="floating-chip chip-code"><FaCode /> <span>Clean code</span></div>
            <div className="floating-chip chip-product"><span className="chip-spark">✳</span> Product thinking</div>
            <div className="art-caption">DESIGN WITH INTENT. BUILD WITH PURPOSE.</div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
          <div className="hero-index">01 — 06</div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span className="strip-label">WHAT I DO</span><p>Thoughtful interfaces <b>+</b> dependable engineering <b>+</b> products people enjoy using.</p><span className="strip-symbol">✳</span></div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading"><div><span className="section-kicker">01 / A LITTLE ABOUT ME</span><h2>Engineer by craft.<br /><em>Builder by nature.</em></h2></div><p className="section-intro">I like working where technology meets real-world problems — understanding the why, shaping the experience, and building the how.</p></div>
          <div className="about-grid">
            <div className="about-story"><p className="large-copy">I’m a full stack developer focused on creating <span>reliable, intuitive and scalable web experiences.</span></p><p>My work spans modern frontend development, backend APIs, database-driven applications and the practical decisions that take a product from an idea to a live experience.</p><p>I enjoy owning the whole journey: asking better questions, simplifying complexity, writing maintainable code and improving the product with every iteration.</p><div className="signature-line"><span className="signature">Prateek Srivastava</span><span className="signature-caption">Building scalable web applications and meaningful digital products.</span></div></div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-number">01</span><div><b>End-to-end thinking</b><p>Comfortable moving between interfaces, APIs, data and deployment.</p></div></div>
              <div className="fact-card"><span className="fact-number">02</span><div><b>Product perspective</b><p>Focused on the user journey, not just the feature checklist.</p></div></div>
              <div className="fact-card"><span className="fact-number">03</span><div><b>Continuous improvement</b><p>Curious about better tools, cleaner systems and stronger outcomes.</p></div></div>
              <div className="fact-note"><span>MY APPROACH</span><b>Make it useful.<br />Make it clear.<br /><i>Make it last.</i></b></div>
            </div>
          </div>
        </section>

        <section className="skills-section">
          <div className="section-wrap">
            <div className="section-heading compact"><div><span className="section-kicker">02 / THE TOOLKIT</span><h2>Tools I use to<br /><em>make things happen.</em></h2></div><p className="section-intro">A practical toolkit for building modern, full stack web applications — and the curiosity to keep learning.</p></div>
            <div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><div className="skill-group-head"><span>0{index + 1}</span><h3>{group.title}</h3></div><div className="skill-list">{group.items.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div></div>)}</div>
          </div>
        </section>

        <section className="content-section section-wrap work-section" id="work">
          <div className="section-heading"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Ideas, meet <em>execution.</em></h2></div><p className="section-intro">A selection of products and experiments that reflect how I approach real problems through thoughtful engineering.</p></div>
          <div className="work-console">
            <div className="work-console-top"><span><i /> PROJECT_DATABASE</span><span>06 ENTRIES / CURATED</span></div>
            <div className="project-filters" role="tablist" aria-label="Filter projects">
              {[['ALL','ALL WORK'],['PERSONAL','PERSONAL'],['COMPANY','COMPANY'],['WIP','IN PROGRESS']].map(([value,label]) => <button key={value} role="tab" aria-selected={projectFilter === value} className={projectFilter === value ? 'project-filter active' : 'project-filter'} onClick={() => setProjectFilter(value)}>{label}<span>{value === 'ALL' ? projects.length : projects.filter((p) => p.category === value).length.toString().padStart(2,'0')}</span></button>)}
            </div>
          </div>
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project,index) => <motion.article layout key={project.number} className={'project-card project-tile ' + (project.featured ? 'project-featured' : '')} initial={{ opacity: 0, y: 26, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.97 }} transition={{ duration: 0.42, delay: index * 0.045, ease: [0.2,0.7,0.2,1] }}>
                <div className={'project-visual visual-' + project.visual}>
                  <div className="visual-window"><div className="visual-window-top"><span /><span /><span /><b>{project.name}</b></div>
                    {project.visual === 'glam' ? <div className="glam-preview"><div className="glam-nav">GLAMVYA <span>DISCOVER&nbsp;&nbsp; SERVICES&nbsp;&nbsp; ACCOUNT</span></div><div className="glam-content"><small>BEAUTY, ON YOUR TERMS</small><strong>Your moment.<br /><i>Your beauty.</i></strong><span className="glam-cta">EXPLORE SERVICES ↗</span></div><div className="glam-side">BOOK · CONNECT · GLOW</div></div> : <div className="flow-preview"><div className="flow-sidebar"><i /><i /><i /><i /></div><div className="flow-main"><small>{project.category} / PRODUCT PREVIEW</small><b>{project.visual === 'pdf' ? <>Build for<br/>the next scale.</> : <>Workflows<br/>that connect.</>}</b><div className="flow-bars"><i /><i /><i /></div></div></div>}
                  </div>
                  <span className="project-index">{project.number} / 06</span>
                  <span className="project-category">{project.category}</span>
                  <span className="project-corner">↗</span>
                </div>
                <div className="project-info"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.slice(0,5).map((tag) => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.link === 'https://github.com/PrateekSrivastava1996' ? '#contact' : project.link} target={project.link === 'https://github.com/PrateekSrivastava1996' ? undefined : '_blank'} rel="noreferrer">{project.name === 'GLAMVYA' ? 'Visit website' : project.link === 'https://github.com/PrateekSrivastava1996' ? 'Discuss this work' : project.link.includes('github.com') ? 'Explore repository' : 'Visit live project'} <FaArrowRight /></a></div>
              </motion.article>)}
            </AnimatePresence>
          </motion.div>
          <div className="work-footnote"><span>END_OF_PROJECT_LOG</span><span>Personal builds, team contributions & ongoing experiments <i>↗</i></span></div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-heading"><div><span className="section-kicker">04 / THE JOURNEY</span><h2>Experience that<br /><em>keeps evolving.</em></h2></div><p className="section-intro">A growing journey across development teams, product challenges and hands-on learning.</p></div>
            <div className="timeline">{experience.map((item, index) => <div className="timeline-item" key={item.company}><div className="timeline-marker"><span>0{index + 1}</span></div><div className="timeline-content"><div className="timeline-top"><h3>{item.company}</h3><span>{item.period}</span></div><b>{item.role}</b><p>{item.note}</p></div></div>)}</div>
            <div className="education-card"><span className="section-kicker">EDUCATION</span><div><h3>Bachelor of Computer Applications (BCA)</h3><p>Mahatma Gandhi Kashi Vidyapeeth · Prayagraj, India</p></div></div>
            <div className="journey-note"><span className="note-icon">✳</span><p>Every project adds a new perspective. The goal stays the same: <b>build better software and create meaningful impact.</b></p></div>
          </div>
        </section>

        <section className="ai-lab-section" id="ai-lab">
          <div className="section-wrap ai-lab-inner">
            <div className="ai-visual" aria-hidden="true"><div className="ai-orbit ai-orbit-one" /><div className="ai-orbit ai-orbit-two" /><div className="ai-core"><span>PS</span></div><i className="ai-particle particle-one" /><i className="ai-particle particle-two" /><i className="ai-particle particle-three" /></div>
            <div className="ai-copy"><span className="section-kicker">05 / INTELLIGENCE IN MOTION</span><h2>Curiosity is my<br/><em>favorite framework.</em></h2><p>I explore how AI can make digital products more useful — from intelligent workflows to better ways of finding, understanding and acting on information.</p><div className="ai-status"><span><i /> EXPLORING AI-ASSISTED EXPERIENCES</span><span>HUMAN-CENTERED BY DESIGN</span></div></div>
          </div>
        </section>
        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel"><div className="contact-orbit" /><span className="section-kicker">06 / HAVE A GOOD ONE IN MIND?</span><h2>Let's make<br /><em>something matter.</em></h2><p>Have a role, a product idea or a project that needs a thoughtful developer? I'd love to hear what you're working on.</p><a className="button button-primary contact-button" href="mailto:prateeksri121@gmail.com">Email me <FaExternalLinkAlt /></a><div className="contact-links"><a href="https://github.com/PrateekSrivastava1996" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a><span className="contact-separator">/</span><a href="mailto:prateeksri121@gmail.com">prateeksri121@gmail.com</a><span className="contact-separator">/</span><span className="contact-note">Open to meaningful conversations</span></div></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-brand" href="#home">P<span>.</span></a><span>© {new Date().getFullYear()} Prateek Srivastava. Built with intent.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
