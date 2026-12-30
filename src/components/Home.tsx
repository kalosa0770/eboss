'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, ChevronRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { benefits, industries, navigation, photos, services, solutions } from './data'
import { HeroNetwork, MiniDiagram } from './Diagrams'
import { EditorialPhoto } from './EditorialPhoto'
import { Reveal } from './Motion'
import Proof from './Proof'
import { useMotionPreference } from './motionPreference'

function Brand() {
  return <a className="brand" href="#home" aria-label="eBOSS Systems home"><img src="/eboss-logo.png" alt="eBOSS Systems" width={824} height={275} decoding="async" /></a>
}

function Button({ children, href, outline = false, className = '' }: { children: ReactNode; href: string; outline?: boolean; className?: string }) {
  return <a className={`button ${outline ? 'button-outline' : 'button-primary'} ${className}`} href={href}>{children}<ArrowRight size={17} aria-hidden="true"/></a>
}

function Heading({ tag, title, subtitle, center = false }: { tag?: string; title: string; subtitle?: string; center?: boolean }) {
  return <Reveal className={`section-heading${center ? ' heading-center' : ''}`}>{tag && <p className="eyebrow"><span/>{tag}</p>}<h2>{title}</h2>{subtitle && <p className="section-description">{subtitle}</p>}</Reveal>
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 20)
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`) }, { rootMargin: '-25% 0px -50% 0px' })
    navigation.forEach(([, href]) => { const section = document.querySelector(href); if (section) observer.observe(section) })
    return () => { window.removeEventListener('scroll', scroll); observer.disconnect() }
  }, [])
  return <header className={`site-header${scrolled ? ' header-scrolled' : ''}`} id="home"><div className="container nav-inner"><Brand/><nav id="main-navigation" className={`navigation${menuOpen ? ' navigation-open' : ''}`} aria-label="Main navigation">{navigation.map(([name,href]) => <a className={active === href ? 'nav-active' : ''} key={name} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav><div className="nav-actions"><Button href="#contact" className="nav-cta">Get in Touch</Button><button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24}/> : <Menu size={24}/>}</button></div></div></header>
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title"><div className="container hero-inner"><div className="hero-content"><Reveal><p className="hero-tag"><span/> ENTERPRISE TECHNOLOGY PARTNER</p><h1 id="hero-title">The Infrastructure<br className="desktop-break"/> Enterprises <span>Build On</span></h1></Reveal><Reveal delay={.12}><p className="hero-description">eBOSS Systems designs, secures, and supports the technology that keeps banks, government institutions, and growing enterprises running — from network infrastructure to cybersecurity to custom software.</p><div className="hero-actions"><Button href="#contact">Book a Consultation</Button><Button href="#solutions" outline>Explore Solutions</Button></div></Reveal></div><HeroNetwork/></div><div className="container hero-bottom"><span>01 / BUILT FOR WHAT’S NEXT<span>.</span></span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13}/></a></div></section>
}

function About() {
  return <section className="section about" id="about"><div className="container about-layout"><div className="about-content"><Heading tag="ABOUT eBOSS" title="Enterprise technology, engineered for performance and trust"/><Reveal delay={.1}><p className="about-copy">eBOSS Systems Limited provides enterprise technology solutions that strengthen how organisations operate — improving performance, protecting critical data, and simplifying complex infrastructure. We work alongside banks, government institutions, and private enterprises to plan, deploy, and support the systems their operations depend on — from the network layer to the customer-facing experience.</p></Reveal></div><Reveal className="about-photo" delay={.15}><EditorialPhoto photo={photos.about} variant="about"><div className="photo-badge"><span><i/>Enterprise continuity</span><small>BUILT FOR WHAT’S NEXT.</small></div></EditorialPhoto></Reveal></div></section>
}

function Solutions() {
  return <section className="section solutions" id="solutions"><div className="container"><Heading tag="CORE SOLUTIONS" title="Complete solution categories, not just products" subtitle="We group our capabilities into focused solution areas so every engagement starts with the right foundation — not a list of disconnected tools."/><div className="bento-grid">{solutions.map((solution,index) => <Reveal key={solution.title} className={`bento-item bento-${index+1}`} delay={index % 3 * .06}><article id={`solution-${index+1}`} className="bento-card" onPointerMove={event => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--x', `${event.clientX-rect.left}px`); event.currentTarget.style.setProperty('--y', `${event.clientY-rect.top}px`) }}>{(solution.visual === 'security' || solution.visual === 'infrastructure') && <div className="bento-photo"><EditorialPhoto photo={solution.visual === 'security' ? { ...photos.security, alt: '' } : { ...photos.infrastructure, alt: '' }} variant="bento"/></div>}<div className="bento-text"><div className="bento-top"><solution.icon size={22} strokeWidth={1.7} aria-hidden="true"/><span>0{index+1} /</span></div><h3>{solution.title}</h3><p>{solution.description}</p></div><MiniDiagram type={solution.visual}/></article></Reveal>)}</div></div></section>
}

function Services() {
  const [selected, setSelected] = useState(0)
  const reduced = useMotionPreference()
  const service = services[selected]
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % services.length
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + services.length) % services.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = services.length - 1
    else return
    event.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return <section className="section services" id="services"><div className="container"><Heading tag="FEATURED SERVICES" title="Specialist services within every solution area" subtitle="A closer look at the specific capabilities enterprises rely on us for most."/><Reveal><div className="service-switcher"><div className="service-tabs" role="tablist" aria-label="Featured services" aria-orientation="vertical">{services.map((item,index) => <button type="button" className={`service-tab${selected === index ? ' service-tab-active' : ''}`} role="tab" id={`service-tab-${index}`} aria-controls="service-panel" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} key={item.title} ref={element => { tabs.current[index] = element }} onClick={() => setSelected(index)} onKeyDown={event => navigate(event,index)}>{selected === index && <motion.span className="service-active" layoutId="service-indicator" transition={{ type: 'spring', stiffness: 400, damping: 34 }}/>}<span className="service-number">0{index+1}</span><span>{item.title}</span><ChevronRight size={17} aria-hidden="true"/></button>)}</div><div className="service-panel" id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${selected}`} tabIndex={0}><div className="service-panel-inner"><div className="service-panel-top"><span><i/> {service.label}</span><span>0{selected+1} / 09</span></div><div className="service-preview"><AnimatePresence initial={false}>{<motion.div className="service-photo-layer" key={service.photo.src} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .45 }}><EditorialPhoto photo={service.photo} variant="service" eager><div className="service-photo-diagram"><MiniDiagram type={service.visual}/></div></EditorialPhoto></motion.div>}</AnimatePresence></div><AnimatePresence mode="wait" initial={false}><motion.div className="service-panel-copy" key={service.title} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}><div className="service-panel-icon"><service.icon size={26} strokeWidth={1.7} aria-hidden="true"/></div><h3>{service.title}</h3><p>{service.description}</p><a href={`mailto:info@eboss.co.za?subject=${encodeURIComponent(service.title)}`}>Request this service <ArrowRight size={17} aria-hidden="true"/></a></motion.div></AnimatePresence><div className="service-panel-bottom"><span><i/> {service.status}</span><span>eBOSS SYSTEMS<span>.</span></span></div></div></div></div></Reveal></div></section>
}

function WhyUs() {
  return <section className="section why" id="why-us"><div className="container"><Heading tag="WHY CHOOSE eBOSS" title="Trusted by organisations that can't afford downtime"/><div className="benefits-grid">{benefits.map((benefit,index) => <Reveal key={benefit.title} delay={index % 3 * .06}><article className="benefit"><benefit.icon size={25} strokeWidth={1.7}/><h3>{benefit.title}</h3><p>{benefit.description}</p></article></Reveal>)}</div></div></section>
}

function Industries() {
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  return <section className="industries" id="industries" aria-labelledby="industries-title"><div className="container"><p className="industries-label" id="industries-title">BUILT FOR THE SECTORS THAT RUN ON TRUST</p></div><div className="marquee" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false) }}><div className={`marquee-track${paused || hovered ? ' marquee-paused' : ''}`}>{[0,1].map(copy => <div className="marquee-group" aria-hidden={copy === 1 ? true : undefined} key={copy}>{industries.map(industry => <span className="industry" key={industry.title}><industry.icon size={19} strokeWidth={1.6} aria-hidden="true"/>{industry.title}</span>)}</div>)}</div><button type="button" className="marquee-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? 'Play industries' : 'Pause industries'}</button></div></section>
}

function Contact() {
  return <section className="section contact" id="contact"><div className="container"><Reveal><div className="contact-banner"><div className="contact-decoration" aria-hidden="true"><i/><i/><i/></div><div className="contact-content"><p className="eyebrow"><span/> LET’S TALK TECHNOLOGY</p><h2>Let's Build Your<br/>Digital Future</h2><p>Tell us about your operation and we'll recommend the right combination of infrastructure, security, and software to support it.</p><div className="contact-actions"><Button href="mailto:info@eboss.co.za?subject=Book%20a%20Consultation">Book a Consultation</Button><Button href="tel:+260978534945" outline>Call Us Today</Button></div></div><div className="contact-side" aria-hidden="true"><span>01 / CONNECT</span><ArrowUpRight size={78} strokeWidth={.75}/><span>THE FUTURE IS<br/>BUILT TOGETHER<span>.</span></span></div></div></Reveal></div></section>
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Brand/><p>Enterprise technology solutions for organisations that demand reliability, security, and performance.</p></div><div className="footer-links"><h3>Company</h3><a href="#about">About eBOSS</a><a href="#solutions">Core Solutions</a><a href="#why-us">Why Choose Us</a><a href="#industries">Industries</a></div><div className="footer-links"><h3>Solutions</h3><a href="#solution-2">Cybersecurity</a><a href="#solution-4">Networking</a><a href="#solution-3">Infrastructure</a><a href="#solution-5">Software Development</a></div><div className="footer-contact"><h3>Contact</h3><a href="https://www.google.com/maps/search/?api=1&query=Premium%20House%2C%20Suite%20603%2C%2010101%2C%20Zambia" target="_blank" rel="noreferrer"><MapPin size={17} aria-hidden="true"/><span>Premium House, Suite 603, 10101, Zambia</span></a><a href="tel:+260978534945"><Phone size={17} aria-hidden="true"/><span>+260 978534945</span></a><a href="mailto:info@eboss.co.za"><Mail size={17} aria-hidden="true"/><span>info@eboss.co.za</span></a></div></div><div className="footer-bottom"><span>© 2026 eBOSS Systems Limited. All rights reserved.</span><a href="#home">Back to top <ArrowUp size={13} aria-hidden="true"/></a></div></div></footer>
}

export default function Home() {
  return <><a href="#main-content" className="skip-link">Skip to content</a><Navigation/><main id="main-content" className="relative"><Hero/><Industries/><About/><Proof/><Solutions/><Services/><WhyUs/><Contact/></main><Footer/></>
}
