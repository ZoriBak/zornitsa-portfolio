
import './App.css'
import './KotPot.css'
import './Nana.css'
import { useEffect } from 'react'

function HomePage() {
  useEffect(() => {
    const root = document.querySelector('.portfolio')
    if (!root) return undefined

    const navLinks = [...root.querySelectorAll('.nav-links a')]
    const updateActiveNav = () => {
      const marker = Math.min(180, window.innerHeight * 0.24)
      let activeHref = '/'

      ;['work', 'about', 'contact'].forEach((sectionId) => {
        const section = document.getElementById(sectionId)
        if (section && section.getBoundingClientRect().top <= marker) {
          activeHref = `#${sectionId}`
        }
      })

      navLinks.forEach((link) => {
        if (link.getAttribute('href') === activeHref) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    }

    updateActiveNav()
    window.addEventListener('scroll', updateActiveNav, { passive: true })
    window.addEventListener('resize', updateActiveNav)
    window.addEventListener('hashchange', updateActiveNav)

    const revealTargets = [...root.querySelectorAll('[data-editorial-reveal]')]
    const parallaxTargets = [...root.querySelectorAll('[data-editorial-parallax]')]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const magneticTargets = [...root.querySelectorAll('.project-card, .about-cv, .contact-link, .nav-links a')]
    const updateMagnet = (event) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
      const target = event.target.closest('.project-card, .about-cv, .contact-link, .nav-links a')
      if (!target || !root.contains(target)) return
      const bounds = target.getBoundingClientRect()
      const strength = target.matches('.project-card') ? 3 : target.matches('.nav-links a') ? 2 : 5
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * strength
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * strength
      target.style.setProperty('--magnet-x', `${x.toFixed(1)}px`)
      target.style.setProperty('--magnet-y', `${y.toFixed(1)}px`)
      if (target.matches('.project-card')) {
        target.style.setProperty('--card-image-x', `${(x * 1.5).toFixed(1)}px`)
        target.style.setProperty('--card-image-y', `${(y * 1.5).toFixed(1)}px`)
      }
    }
    const resetMagnet = (event) => {
      const target = event.target.closest('.project-card, .about-cv, .contact-link, .nav-links a')
      if (target && !target.contains(event.relatedTarget)) {
        target.style.removeProperty('--magnet-x')
        target.style.removeProperty('--magnet-y')
        target.style.removeProperty('--card-image-x')
        target.style.removeProperty('--card-image-y')
      }
    }

    root.addEventListener('pointermove', updateMagnet, { passive: true })
    root.addEventListener('pointerout', resetMagnet)

    const cleanupMagnet = () => {
      root.removeEventListener('pointermove', updateMagnet)
      root.removeEventListener('pointerout', resetMagnet)
      magneticTargets.forEach((target) => {
        target.style.removeProperty('--magnet-x')
        target.style.removeProperty('--magnet-y')
        target.style.removeProperty('--card-image-x')
        target.style.removeProperty('--card-image-y')
      })
    }

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((node) => node.classList.add('is-editorial-visible'))
      return () => {
        cleanupMagnet()
        window.removeEventListener('scroll', updateActiveNav)
        window.removeEventListener('resize', updateActiveNav)
        window.removeEventListener('hashchange', updateActiveNav)
      }
    }

    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-editorial-visible')
        observer.unobserve(entry.target)
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })

    revealTargets.forEach((node) => observer.observe(node))

    let frame = 0
    const updateParallax = () => {
      frame = 0
      parallaxTargets.forEach((node) => {
        const bounds = node.getBoundingClientRect()
        const factor = Number(node.dataset.editorialParallax) || 0.02
        const offset = Math.max(-18, Math.min(18, (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) * factor))
        node.style.setProperty('--editorial-parallax-y', `${offset.toFixed(1)}px`)
      })
    }
    const scheduleParallax = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax)
    }

    scheduleParallax()
    window.addEventListener('scroll', scheduleParallax, { passive: true })
    window.addEventListener('resize', scheduleParallax)

    return () => {
      observer.disconnect()
      cleanupMagnet()
      window.removeEventListener('scroll', updateActiveNav)
      window.removeEventListener('resize', updateActiveNav)
      window.removeEventListener('hashchange', updateActiveNav)
      window.removeEventListener('scroll', scheduleParallax)
      window.removeEventListener('resize', scheduleParallax)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <main className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#" className="nav-logo">ZB<span>®</span></a>

        <div className="nav-links">
          <a
            className="nav-home"
            href="/"
            onClick={(event) => {
              if (window.location.pathname.replace(/\/$/, '') === '') {
                event.preventDefault()
                window.history.replaceState(null, '', '/')
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                })
              }
            }}
          >HOME</a>
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </div>

        <a className="nav-status" href="mailto:bakzori15@gmail.com">
          <span className="status-dot" />
          AVAILABLE FOR INTERNSHIPS
        </a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-meta" data-editorial-reveal="1">
          <span>INDEPENDENT CREATIVE / BELGIUM</span>
          <span>PORTFOLIO NO. 001 — 2026</span>
        </div>

        <div className="hero-copy">
          <p className="hero-kicker" data-editorial-reveal="2">WELCOME TO MY CREATIVE WORLD <span>↘</span></p>
          <h1 data-editorial-reveal="3" aria-label="Not here to play it safe">
            <span className="hero-title-line hero-title-line-one"><span>NOT</span> <span>HERE</span></span>
            <span className="hero-title-line hero-title-line-two"><b>TO</b> <em>PLAY</em></span>
            <span className="hero-title-line hero-title-line-three"><b>IT</b> <i>SAFE<span className="hero-safe-dot">.</span></i></span>
          </h1>
          <div className="hero-nameplate" data-editorial-reveal="4">
            <span>THE CREATIVE BEHIND THE SCREEN</span>
            <h2>ZORNITSA<br />BAKARDZHIEVA<span>®</span></h2>
          </div>
        </div>

        <div className="hero-sticker" data-editorial-reveal="4" data-editorial-parallax="0.025" aria-label="Ideas in motion, established 2025">
          <span className="sticker-star" aria-hidden="true">✳︎</span>
          <span>IDEAS<br />IN MOTION</span>
        </div>

        <p className="hero-side-note" data-editorial-parallax="0.012">THINK DIFFERENT. MAKE SOMETHING.</p>
      </section>

      {/* MOVING MESSAGE */}
      <div className="marquee" aria-label="Ideas into experiences">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              IDEAS INTO EXPERIENCES <b>✳︎</b> DESIGN WITH PURPOSE <b>✳︎</b>
            </span>
          ))}
        </div>
      </div>

      {/* WORK */}
      <section id="work" className="work-section">
        <div className="section-heading">
          <span data-editorial-reveal="1">01 / SELECTED WORK</span>
          <span data-editorial-reveal="2">2025 — 2026</span>
        </div>

        <h2 className="work-title" data-editorial-reveal="2">
          MADE WITH<br />
          <span>INTENTION.</span>
        </h2>

        <div className="project-grid">

          <a href="/work/kotpot" className="project-card kotpot" data-editorial-reveal="3" aria-label="View the KotPot case study">
            <div className="project-top">
              <span>01 / PRODUCT DESIGN</span>
              <span className="kp-card-arrow">↗</span>
            </div>

            <div className="kotpot-art" aria-label="KotPot logo and Stewie mascot">
              <span className="kp-card-orbit kp-orbit-one" />
              <span className="kp-card-orbit kp-orbit-two" />
              <span className="kp-card-spark">✳︎</span>
              <div className="kp-card-character">
                <img src="/kotpot/03 - App Screens/kotpot-screen-splash.png" alt="Stewie, KotPot's cheerful mascot" />
              </div>
              <div className="kp-card-logo">
                <img src="/kotpot/01 - Brand & Identity/brand-guideline-logo-clear-space.png" alt="KotPot wordmark from the original brand guidelines" />
              </div>
              <span className="art-caption">A LITTLE MORE TOGETHER.</span>
            </div>

            <div className="project-info">
              <div>
                <h3>KotPot<span>®</span></h3>
                <p>Cooking together. Connecting better.</p>
              </div>
              <span className="project-number">01</span>
            </div>

            <div className="project-tags">
              <span>UX RESEARCH</span>
              <span>PRODUCT DESIGN</span>
              <span>BRANDING</span>
            </div>
          </a>

          <a href="/work/nana" className="project-card nana" data-editorial-reveal="4" aria-label="Open the Nana case study">
            <div className="project-top">
              <span>02 / DIGITAL EXPERIENCE</span>
              <span className="nana-card-arrow" aria-hidden="true">↗</span>
            </div>

            <div className="nana-art">
              <img src="/nana/01 - Brand & Identity/nana-website.png" alt="Nana child-health app concept with a child and app screen" loading="lazy" />
              <span className="nana-art-label">A VISUAL VOICE FOR WHEN IT HURTS</span>
            </div>

            <div className="project-info">
              <div>
                <h3>Nana<span>®</span></h3>
                <p>Making pain easier to communicate.</p>
              </div>
              <span className="project-number">02</span>
            </div>

            <div className="project-tags">
              <span>UX/UI DESIGN</span>
              <span>INTERACTION</span>
              <span>PROTOTYPING</span>
            </div>
          </a>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">
        <div className="about-topline" data-editorial-reveal="1">
          <span>02 / THE PERSON BEHIND THE PIXELS</span>
          <span>ABOUT ME</span>
        </div>

        <div className="about-layout">
          <div className="about-identity" data-editorial-reveal="2">
            <h2 className="about-headline" aria-label="About me">
              <span>ABOUT</span>
              <em>ME.</em>
            </h2>
            <div className="about-id-card" data-editorial-reveal="3" data-editorial-parallax="0.018">
              <div className="about-id-topline"><span>CREATIVE ID / 001</span><span>BE</span></div>
              <strong>ZORNITSA<br />BAKARDZHIEVA</strong>
              <span className="about-id-role">UI/UX &amp; PRODUCT DESIGN</span>
              <span className="about-id-spark" aria-hidden="true">✳︎</span>
              <span className="about-id-barcode" aria-hidden="true" />
            </div>
          </div>
          <div className="about-details" data-editorial-reveal="3">
            <span className="about-spark" aria-hidden="true">✳︎</span>
            <p>
              I'm Zornitsa, a final-year International Digital
              Experience Design student at Thomas More University
              of Applied Sciences in Belgium.
            </p>
            <p>
              I enjoy bringing ideas to life through UX/UI design,
              product thinking, visual identities and front-end
              development. I'm interested in the details that make
              digital experiences feel meaningful.
            </p>
            <strong>ALWAYS CURIOUS. ALWAYS CREATING.</strong>
            <a
              className="about-cv"
              data-editorial-reveal="4"
              href="/Zornitsa-Bakardzhieva-CV.pdf"
              download="Zornitsa-Bakardzhieva-CV.pdf"
              aria-label="Download Zornitsa Bakardzhieva's CV as a PDF"
            >
              <span className="about-cv-barcode" aria-hidden="true" />
              <span className="about-cv-label">DOWNLOAD CV</span>
              <span className="about-cv-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <span className="contact-label" data-editorial-reveal="1">03 / YOUR NEXT CREATIVE INTERN?</span>
        <span className="contact-star" data-editorial-reveal="2" data-editorial-parallax="0.02">✳︎</span>

        <h2 data-editorial-reveal="2">
          <span className="contact-line contact-line-first">LET'S WORK</span><br />
          <span className="contact-line contact-line-second">TOGETHER<span className="contact-period">.</span></span>
        </h2>

        <a href="mailto:bakzori15@gmail.com" className="contact-link" data-editorial-reveal="3">
          BAKZORI15@GMAIL.COM <span>↗</span>
        </a>

        <p data-editorial-reveal="3">GOOD IDEAS START WITH A HELLO.</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2026 ZORNITSA BAKARDZHIEVA</span>
        <span>DESIGNED WITH INTENTION.</span>
        <a href="#">BACK TO TOP ↑</a>
      </footer>

    </main>
  )
}

const asset = (folder, filename) => `/kotpot/${folder}/${filename}`

const brandAssets = [
  ['Moodboard', 'kotpot-brand-moodboard.png', '01 - Brand & Identity'],
  ['Logo exploration', 'kotpot-logo-exploration.png', '01 - Brand & Identity'],
  ['Logo clear space', 'brand-guideline-logo-clear-space.png', '01 - Brand & Identity'],
  ['Secondary logo', 'brand-guideline-secondary-logo.png', '01 - Brand & Identity'],
]

const mascotAssets = [
  ['First sketches', 'kotpot-mascot-initial-sketches.png', '02 - Mascot & Illustrations'],
  ['Character studies', 'mascot-character-sketches.png', '02 - Mascot & Illustrations'],
  ['Stewie pose library', 'kotpot-stewie-mascot-poses.png', '02 - Mascot & Illustrations'],
]

const processAssets = [
  ['Naming exploration', 'brand-name-exploration.png'],
  ['Early mascot concepts', 'mascot-initial-concepts.png'],
  ['Stewie poses and decorative language', 'stewie-mascot-poses-and-decor.png'],
  ['Recipe creation wireframes', 'app-recipe-creation-wireframes.png'],
  ['App structure explorations', 'app-final-design-wireframes.png'],
]

const processStages = [
  ['01', 'NAMING / BRAND', 'A name with a shared spirit', 'Exploring names that feel social, memorable, and rooted in the idea of a shared pot.', 'process-name'],
  ['02', 'CHARACTER / CONCEPTS', 'Finding Stewie', 'Early character directions explore how KotPot could feel warm, expressive, and easy to approach.', 'process-character'],
  ['03', 'ILLUSTRATION / WORLD', 'Building his world', 'Pose and decor studies develop a flexible visual language around the final mascot.', 'process-world'],
  ['04', 'INTERACTION / EXPLORATION', 'Testing a creation flow', 'Recipe-creation wireframes are an early design exploration, not final platform functionality.', 'process-recipe'],
  ['05', 'PRODUCT / STRUCTURE', 'Shaping the app', 'Screen structure and interface iterations bring the shared cooking experience into focus.', 'process-app']
]

const screenAssets = [
  ['01', 'Splash', 'kotpot-screen-splash.png', 'A warm first hello establishes the world and personality of KotPot.'],
  ['02', 'Welcome', 'kotpot-screen-welcome.png', 'An inviting introduction frames cooking together as a way to meet people.'],
  ['03', 'Theme of the month', 'kotpot-screen-theme-of-the-month.png', 'A shared monthly prompt gives students an easy reason to join in.'],
  ['04', 'Discover', 'kotpot-screen-discover-empty.png', 'The discovery state makes room for sessions and community activity to grow.'],
  ['05', 'Published session', 'kotpot-screen-session-published.png', 'A clear confirmation celebrates taking the first step and sharing a session.'],
]

function ImageFigure({ src, alt, className = '', loading = 'lazy', width, height }) {
  return <figure className={`case-figure ${className}`}><img src={src} alt={alt} loading={loading} width={width} height={height} /></figure>
}

function CaseHeader() {
  return <header className="case-nav"><a href="/#work" className="case-back">← <span>BACK TO PORTFOLIO</span></a><a href="/" className="case-mark">ZB<span>®</span></a><a href="#case-outcome" className="case-nav-next">JUMP TO OUTCOME ↘</a></header>
}

function KotPotCaseStudy() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.kotpot-page .reveal')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let observer

    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
    } else {
      observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }), { threshold: 0.12 })
      nodes.forEach((node) => observer.observe(node))
    }

    const parallaxTargets = [...document.querySelectorAll('.kotpot-page .case-hero-art .case-figure img, .kotpot-page .hero-art-shape-one, .kotpot-page .hero-art-shape-two, .kotpot-page .hero-art-sticker')]
    let frame = 0
    const updateParallax = () => {
      frame = 0
      parallaxTargets.forEach((node, index) => {
        const bounds = node.getBoundingClientRect()
        const drift = Math.max(-7, Math.min(7, (window.innerHeight * .5 - (bounds.top + bounds.height * .5)) * (index === 0 ? .008 : -.004)))
        node.style.setProperty('--kp-scroll-y', `${drift.toFixed(1)}px`)
      })
    }
    const scheduleParallax = () => {
      if (!reduceMotion && !frame) frame = window.requestAnimationFrame(updateParallax)
    }
    if (!reduceMotion) {
      scheduleParallax()
      window.addEventListener('scroll', scheduleParallax, { passive: true })
      window.addEventListener('resize', scheduleParallax)
    }

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', scheduleParallax)
      window.removeEventListener('resize', scheduleParallax)
      if (frame) window.cancelAnimationFrame(frame)
      parallaxTargets.forEach((node) => node.style.removeProperty('--kp-scroll-y'))
    }
  }, [])

  return (
    <main className="kotpot-page">
      <CaseHeader />
      <section className="case-hero">
        <div className="case-hero-meta"><span>INDEPENDENT STUDENT PROJECT / 2025—26</span><span>PRODUCT · BRAND · UX/UI</span></div>
        <p className="case-kicker">A LITTLE MORE TOGETHER <span>✳︎</span> 01 / SELECTED WORK</p>
        <h1>KOT<span>POT</span><sup>®</sup></h1>
        <div className="case-hero-bottom">
          <p className="case-deck">Cooking together.<br /><em>Connecting better.</em></p>
          <p className="case-intro">A student cooking-together platform that turns a shared meal into an easy way to connect, belong, and make campus life feel a little closer.</p>
        </div>
        <div className="case-hero-art" aria-label="Stewie and the KotPot identity">
          <span className="hero-art-shape hero-art-shape-one" /><span className="hero-art-shape hero-art-shape-two" />
          <ImageFigure src={asset('02 - Mascot & Illustrations', 'kotpot-stewie-mascot-poses.png')} alt="High-resolution original Stewie mascot poses" loading="eager" width={14890} height={4934} />
          <span className="hero-art-sticker">GOOD FOOD<br />GOOD PEOPLE</span><span className="hero-art-caption">A SHARED TABLE IS A GOOD PLACE TO START.</span>
        </div>
        <div className="case-facts"><span><b>MY ROLE</b>Product design · brand identity · UX/UI</span><span><b>WHO IT'S FOR</b>Students looking to cook and connect</span><span><b>FOCUS</b>Making shared cooking feel approachable</span></div>
      </section>

      <section className="case-idea reveal" id="the-idea">
        <div className="case-section-label"><span>01 / THE IDEA</span><span>MORE THAN A MEAL</span></div>
        <div className="idea-layout"><h2>GOOD FOOD.<br /><i>GOOD PEOPLE.</i></h2><div className="idea-copy"><span className="idea-star">✳︎</span><p>Starting university can mean new places and new faces. KotPot gives students a low-pressure way to meet around something familiar: making and sharing food.</p><p>The product is a social cooking platform. It helps people find and join shared cooking sessions, so the connection is the main ingredient.</p><strong>COOK TOGETHER. FEEL AT HOME.</strong></div></div>
        <div className="idea-ribbon"><span>MEET AROUND THE TABLE <b>✳︎</b> MAKE SOMETHING TOGETHER <b>✳︎</b> MAKE CAMPUS FEEL CLOSER <b>✳︎</b> </span></div>
      </section>

      <section className="case-brand reveal" id="brand-identity">
        <div className="case-section-label"><span>02 / BRAND IDENTITY</span><span>WARM, OPEN, PLAYFUL</span></div>
        <div className="section-title-row"><h2>A TABLE<br />WITH <i>CHARACTER.</i></h2><p>The identity brings a welcoming energy to the product. A bold wordmark, expressive shapes, and a warm, food-inspired palette make KotPot feel friendly from the first glance.</p></div>
        <div className="brand-gallery">
          <div className="brand-mood reveal"><ImageFigure src={asset(brandAssets[0][2], brandAssets[0][1])} alt="KotPot moodboard showing the project's visual direction" /><span>THE VISUAL STARTING POINT <b>01</b></span></div>
          <div className="brand-logo reveal"><ImageFigure src={asset(brandAssets[1][2], brandAssets[1][1])} alt="KotPot logo exploration and wordmark development" /><span>WORDMARK EXPLORATION <b>02</b></span></div>
          <div className="brand-guides reveal"><ImageFigure src={asset(brandAssets[2][2], brandAssets[2][1])} alt="KotPot primary logo clear space guideline" /><ImageFigure src={asset(brandAssets[3][2], brandAssets[3][1])} alt="KotPot secondary logo guideline" /><span>CONSISTENCY, AT EVERY SIZE <b>03</b></span></div>
        </div>
        <div className="brand-palette"><span>THE KOTPOT PALETTE</span>{[['STEWIE YELLOW','#F7C547'],['KOT BLUE','#426BC2'],['COCOA','#432F2F'],['STEWIE NAPKIN','#41BDDB']].map(([name,color])=><div className="swatch" key={name}><i style={{backgroundColor:color}}/><span>{name}<small>{color}</small></span></div>)}</div>
      </section>

      <section className="case-stewie reveal" id="stewie">
        <div className="case-section-label"><span>03 / MEET STEWIE</span><span>THE FRIENDLY FACE OF KOTPOT</span></div>
        <div className="stewie-heading"><span className="stewie-stamp">YOUR<br />TABLE<br />MATE</span><h2>MEET<br /><i>STEWIE.</i></h2><p>A playful mascot gives the brand a welcoming companion: expressive, memorable, and ready to make joining in feel less intimidating.</p></div>
        <div className="stewie-sketch-grid">
          <div className="sketch-one"><ImageFigure src={asset(mascotAssets[0][2], mascotAssets[0][1])} alt="Early KotPot mascot sketches" /><span>01 / FIRST THOUGHTS</span></div>
          <div className="sketch-two"><ImageFigure src={asset(mascotAssets[1][2], mascotAssets[1][1])} alt="Character sketch variations for the KotPot mascot" /><span>02 / FINDING HIS FORM</span></div>
        </div>
        <div className="stewie-poses"><ImageFigure src={asset(mascotAssets[2][2], mascotAssets[2][1])} alt="Stewie mascot shown in a wide range of expressive poses" /><span>03 / STEWIE IN HIS ELEMENT <b>✳︎</b> ALWAYS READY TO JOIN IN</span></div>
      </section>

      <section className="case-process reveal" id="process">
        <div className="case-section-label"><span>04 / THE DESIGN PROCESS</span><span>FROM A NAME TO A SHARED EXPERIENCE</span></div>
        <div className="section-title-row process-title"><h2>MADE BY<br />EXPLORING.</h2><p>Ideas took shape through naming, character and interface exploration. Early recipe-creation wireframes are shown as part of that exploration; they are not final KotPot functionality.</p></div>
        <div className="process-timeline">
          {processAssets.map(([label, filename], index) => {
            const [number, category, title, description, layout] = processStages[index]
            return <article className={`process-item ${layout} reveal`} key={filename}>
              <div className="process-item-meta"><b>{number}</b><span>{category}</span><i>FIELD NOTE / 0{index + 1}</i></div>
              <ImageFigure src={asset('04 - Design Process', filename)} alt={`${label} — KotPot design process`} />
              <div className="process-item-copy"><h3>{title}</h3><p>{description}</p></div>
            </article>
          })}
        </div>
      </section>

      <section className="case-app reveal" id="app-experience">
        <div className="case-section-label"><span>05 / THE APP EXPERIENCE</span><span>FIVE MOMENTS, ONE SHARED TABLE</span></div>
        <div className="section-title-row"><h2>COME ON<br /><i>IN.</i></h2><p>From a warm introduction to a published session, each screen helps students understand the experience and take a comfortable next step toward cooking together.</p></div>
        <div className="screen-sequence">{screenAssets.map(([number,title,filename,description],index)=><article className={`screen-step screen-step-${index + 1} reveal`} key={filename}><div className="screen-step-heading"><span>{number} / {title}</span><b>↘</b></div><ImageFigure src={asset('03 - App Screens', filename)} alt={`KotPot app screen: ${title}`} /><p>{description}</p></article>)}</div>
      </section>

      <section className="case-outcome reveal" id="case-outcome">
        <div className="case-section-label"><span>06 / THE FINAL OUTCOME</span><span>A LITTLE MORE TOGETHER</span></div>
        <div className="outcome-content"><span className="outcome-burst">✳︎</span><p className="outcome-eyebrow">ONE PLATFORM. A LOT MORE CONNECTION.</p><h2>MAKE ROOM<br />AT THE <i>TABLE.</i></h2><p className="outcome-copy">KotPot brings its product idea, visual identity, Stewie mascot, and app experience together around one simple belief: sharing the act of cooking can help students feel more connected. The result is a friendly, recognizable platform designed to make that first invitation easier.</p><a href="/#work" className="outcome-link">BACK TO ALL WORK <span>↗</span></a></div>
        <footer className="case-footer"><a href="/">ZB®</a><span>DESIGNED WITH INTENTION · © 2026</span><a href="/">RETURN TO PORTFOLIO ↑</a></footer>
      </section>
    </main>
  )
}

const nanaAsset = (folder, filename) => `/nana/${folder}/${filename}`

const nanaScreens = [
  ['01', 'WHERE IT HURTS', 'nana-pain-timing.png', 'A front-and-back body view lets a child point to a place and show where it hurts.'],
  ['02', 'WHAT IT FEELS LIKE', 'nana-body-map.png', 'Clear visual choices give children a way to describe the kind of pain they feel.'],
  ['03', 'HOW MUCH IT HURTS', 'nana-pain-types.png', 'A visual scale with expressive faces helps children communicate intensity.'],
  ['04', 'WHEN IT HAPPENS', 'nana-pain-intensity.png', 'Options such as after food, after play and after sleep help describe when it began.'],
  ['05', 'A HISTORY TO SHARE', 'nana-pain-reports.png', 'A history screen brings report details together for review and sharing.'],
]

function NanaFigure({ src, alt, className = '', loading = 'lazy' }) {
  return <figure className={`nana-figure ${className}`}><img src={src} alt={alt} loading={loading} /></figure>
}

function NanaHeader() {
  return <header className="nana-nav"><a href="/#work" className="nana-back">← <span>BACK TO PORTFOLIO</span></a><a href="/" className="nana-mark">ZB<span>®</span></a><a href="#nana-product" className="nana-nav-next">EXPLORE THE APP ↘</a></header>
}

function NanaCaseStudy() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.nana-page .nana-reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return undefined
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }), { threshold: 0.12 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="nana-page" id="nana-top">
      <NanaHeader />
      <section className="nana-hero">
        <div className="nana-hero-topline"><span>01 / SELECTED WORK</span><span>CHILD HEALTH · DIGITAL PRODUCT</span></div>
        <div className="nana-hero-layout">
          <div className="nana-hero-copy"><p className="nana-kicker">A VISUAL VOICE FOR WHEN IT HURTS</p><h1>Nana<span>®</span></h1><p className="nana-hero-deck">A little help<br />to say <i>“it hurts.”</i></p><p className="nana-intro">A child-focused app concept that helps children communicate pain through visual interaction and guided reporting.</p><a className="nana-hero-link" href="#nana-overview">STEP INSIDE <span>↓</span></a><span className="nana-hero-spark" aria-hidden="true">✳︎</span></div>
          <div className="nana-hero-visual"><span className="nana-hero-side-note">VISUAL GUIDANCE / GENTLE REPORTING</span><NanaFigure src={nanaAsset('01 - Brand & Identity', 'nana-cover.png')} alt="Nana cover artwork featuring the app splash screen on a phone" loading="eager" /><span className="nana-cover-index">N° 01 <i>—</i> NANA APP</span><span className="nana-hero-sticker">A VISUAL<br />VOICE <b>✳︎</b></span></div>
        </div>
        <div className="nana-hero-facts"><span><b>ROLE</b>UX/UI · Product design</span><span><b>DISCIPLINES</b>Digital product · Brand identity</span><span><b>PROJECT TYPE</b>Student concept project</span></div>
      </section>

      <section className="nana-overview nana-reveal" id="nana-overview">
        <div className="nana-section-label"><span>02 / PROJECT OVERVIEW</span><span>WHEN PAIN IS HARD TO EXPLAIN</span></div>
        <div className="nana-overview-layout"><h2>BIG FEELINGS.<br /><i>SMALL STEPS.</i></h2><div className="nana-overview-copy"><span className="nana-overview-marker">THE OPPORTUNITY <b>↘</b></span><p>For a child, describing pain can be difficult. Nana explores a more visual way to communicate what hurts, using a short series of guided prompts.</p><p>Children can indicate where the pain is, what it feels like, how intense it is and when it happens, then review the details in a report.</p><strong>LISTEN FIRST. MAKE IT EASIER TO SHOW.</strong></div></div>
        <div className="nana-principles"><span>01 <b>POINT</b></span><span>02 <b>DESCRIBE</b></span><span>03 <b>REVIEW</b></span><span className="nana-principle-note">A guided path from feeling to telling.</span></div>
      </section>

      <section className="nana-approach nana-reveal" id="nana-approach">
        <div className="nana-section-label"><span>03 / THE APPROACH</span><span>A QUESTION AT A TIME</span></div>
        <div className="nana-approach-heading"><h2>ONE THING<br />AT A TIME <i>✳︎</i></h2><p>The experience breaks a complex feeling into simple visual interactions, so the child can focus on one kind of information at a time.</p></div>
        <div className="nana-approach-list"><article><span>01</span><div><h3>START WITH THE BODY</h3><p>Locate the pain with a simple front-and-back body view.</p></div></article><article><span>02</span><div><h3>MAKE IT DESCRIBABLE</h3><p>Use visual choices to help communicate type, intensity and timing.</p></div></article><article><span>03</span><div><h3>BRING IT TOGETHER</h3><p>Review the selected details in a shareable pain history.</p></div></article></div>
      </section>

      <section className="nana-identity nana-reveal" id="nana-identity">
        <div className="nana-section-label"><span>04 / BRAND IDENTITY</span><span>PLAYFUL, CALM, CLEAR</span></div>
        <div className="nana-identity-heading"><p className="nana-section-kicker">THE VISUAL LANGUAGE</p><h2>GENTLE BY<br /><i>DESIGN.</i></h2><p className="nana-identity-intro">Nana pairs rounded typography, friendly illustration and a bright, approachable palette. The visual system gives the product warmth while keeping each step easy to scan.</p></div>
        <div className="nana-identity-composition">
          <figure className="nana-moodboard"><NanaFigure src={nanaAsset('01 - Brand & Identity', 'nana-moodboard.png')} alt="Nana moodboard showing its audience, colors and visual direction" /><figcaption><b>01</b> / THE VISUAL STARTING POINT</figcaption></figure>
          <div className="nana-identity-stack"><figure className="nana-system"><NanaFigure src={nanaAsset('01 - Brand & Identity', 'nana-design-system.png')} alt="Nana design system for typography, color, components and spacing" /><figcaption><b>02</b> / A SYSTEM FOR CONSISTENCY</figcaption></figure><div className="nana-identity-note"><span>TYPE PAIRING</span><p>Nunito and Fredoka bring a rounded, friendly voice to the interface.</p></div></div>
        </div>
        <figure className="nana-logo-board"><NanaFigure src={nanaAsset('03 - Design Process', 'nana-logo-process.png')} alt="Nana logo exploration board featuring the final colorful wordmark" /><figcaption><b>03</b> / LOGO EXPLORATION → FINAL WORDMARK</figcaption></figure>
      </section>

      <section className="nana-website nana-reveal" id="nana-website">
        <div className="nana-section-label"><span>05 / DIGITAL EXPRESSION</span><span>THE BRAND IN CONTEXT</span></div>
        <div className="nana-website-heading"><h2>A VISUAL VOICE<br /><i>FOR WHEN IT HURTS.</i></h2><p>The website concept introduces Nana through the same warm, visual language, pairing its message with a preview of the app.</p></div>
        <NanaFigure src={nanaAsset('01 - Brand & Identity', 'nana-website.png')} alt="Nana website concept introducing the child health app" className="nana-website-visual" />
        <div className="nana-website-caption"><span>WEBSITE CONCEPT / DIGITAL PRODUCT</span><span>NANA <b>↗</b></span></div>
      </section>

      <section className="nana-product nana-reveal" id="nana-product">
        <div className="nana-section-label"><span>06 / THE APP EXPERIENCE</span><span>FIVE MOMENTS, ONE REPORT</span></div>
        <div className="nana-product-heading"><h2>THE STORY<br /><i>IN FIVE STEPS.</i></h2><p>Each screen helps a child express one part of their experience at a time. The interface moves from a visual prompt toward a report they can review and share.</p></div>
        <div className="nana-screen-stage"><span className="nana-stage-spark nana-stage-spark-one" aria-hidden="true">✳︎</span><span className="nana-stage-spark nana-stage-spark-two" aria-hidden="true">✳︎</span>
          {nanaScreens.map(([number, title, filename, description], index) => <article className={`nana-screen-item nana-screen-item-${index + 1}${filename === 'nana-body-map.png' ? ' nana-screen-item--body-map' : ''} nana-reveal`} key={filename}><div className="nana-screen-copy"><span className="nana-screen-step">{number}</span><div><h3>{title}</h3><p>{description}</p></div></div><div className="nana-phone-frame"><NanaFigure src={nanaAsset('02 - App Screens', filename)} alt={`Nana app screen: ${title}`} /></div><span className="nana-screen-footnote">NANA / INTERACTION 0{index + 1}</span></article>)}
        </div>
        <div className="nana-product-note"><span>THE FLOW</span><p>Locate <b>→</b> describe <b>→</b> rate <b>→</b> review</p></div>
      </section>

      <section className="nana-outcome nana-reveal" id="nana-outcome">
        <div className="nana-section-label"><span>07 / THE OUTCOME</span><span>A CLEARER WAY TO BE HEARD</span></div>
        <div className="nana-outcome-content"><p className="nana-outcome-eyebrow">A VISUAL VOICE FOR WHEN IT HURTS.</p><h2>HELP THEM<br /><i>SHOW</i><br />WHAT WORDS CAN’T.</h2><div className="nana-outcome-summary"><p>Nana brings its brand, guided interactions and reporting view together around one purpose: helping children communicate pain in a way that feels easier to start and easier to share.</p><a href="/#work" className="nana-outcome-link">BACK TO ALL WORK <span>↗</span></a></div></div>
        <footer className="nana-footer"><a href="#nana-top">Nana®</a><span>CHILD HEALTH · DIGITAL PRODUCT</span><a href="/#work">RETURN TO PORTFOLIO ↑</a></footer>
      </section>
    </main>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/work/kotpot') return <KotPotCaseStudy />
  if (path === '/work/nana') return <NanaCaseStudy />
  return <HomePage />
}

export default App
