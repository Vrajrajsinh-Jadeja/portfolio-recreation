"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Asterisk, Plus, Minus, Menu, X, Sun, Moon, MoveUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { n: "01", title: "Solar Guided Selling", type: "E-COMMERCE · UX / DEVELOPMENT", year: "2025", desc: "A guided solar buying journey that turns a monthly electricity bill into a recommended panel kit.", tags: ["WordPress", "WooCommerce", "PHP"], tone: "solar", href: "https://shopzerocarbon.com/" },
  { n: "02", title: "Orbit OS", type: "DIGITAL PRODUCT · CONCEPT", year: "2025", desc: "A minimal operating-system landing experience for creators, built around clarity, motion and focus.", tags: ["Elementor", "Interaction", "UI Design"], tone: "orbit", href: "#" },
  { n: "03", title: "Luxury Commerce", type: "BRAND EXPERIENCE · CONCEPT", year: "2025", desc: "An editorial e-commerce direction for a premium pet lifestyle brand, balancing warmth with restraint.", tags: ["WordPress", "Elementor", "E-commerce"], tone: "luxury", href: "#" },
];

const skills = ["WordPress", "Elementor", "HTML & CSS", "JavaScript", "PHP", "WooCommerce", "Responsive UI", "SEO foundations", "Performance optimisation", "Figma"]; 
const expertise = [
  ["01", "Web development", "Building responsive, maintainable WordPress experiences with a focus on performance and usability."],
  ["02", "Interface design", "Translating ideas into clear visual systems, thoughtful layouts and polished responsive interfaces."],
  ["03", "E-commerce", "Creating product journeys and WooCommerce experiences that make complex choices feel simple."],
];

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState("--:--");
  const [negative, setNegative] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openExp, setOpenExp] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()));
    update(); const timer = window.setInterval(update, 30000);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: true });
    let raf = 0;
    const tick = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    lenis.on("scroll", ScrollTrigger.update);
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker, .hero-title-line, .hero-bottom", { y: 34, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.15 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((el) => {
        gsap.fromTo(el, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });
    }, root);
    return () => { window.clearInterval(timer); cancelAnimationFrame(raf); lenis.destroy(); ctx.revert(); };
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("hello@vrajjadeja.com"); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = "mailto:hello@vrajjadeja.com"; }
  };

  return (
    <main ref={root} className={negative ? "site negative" : "site"}>
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Vraj Jadeja home">VJ<span>®</span></a>
        <div className="top-meta"><span>INDEPENDENT DEVELOPER & DESIGNER</span><span>AHMEDABAD, IN · {time}</span></div>
        <nav className="desktop-nav"><a href="#work">WORK</a><a href="#about">ABOUT</a><a href="#contact">CONTACT <ArrowUpRight size={12}/></a></nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}><a onClick={()=>setMenuOpen(false)} href="#work">WORK</a><a onClick={()=>setMenuOpen(false)} href="#about">ABOUT</a><a onClick={()=>setMenuOpen(false)} href="#contact">CONTACT</a></motion.div>}</AnimatePresence>

      <section className="hero" id="top">
        <div className="hero-kicker"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS <span className="hero-index">PORTFOLIO — 2025 / 26</span></div>
        <div className="hero-heading-wrap"><h1 className="hero-title"><span className="hero-title-line">Digital craft,</span><span className="hero-title-line second">built with <em>intent.</em></span></h1><div className="hero-aside">I DESIGN & DEVELOP<br/>DIGITAL EXPERIENCES<br/>THAT FEEL CONSIDERED.</div></div>
        <div className="hero-bottom"><p>I&apos;m Vraj — a WordPress developer with a designer&apos;s eye. I bring ideas to life through thoughtful interfaces, clean builds and meaningful details.</p><a href="#work" className="round-link" aria-label="Scroll to selected work"><ArrowDownRight size={22}/></a><span className="scroll-note">SCROLL TO EXPLORE <span>↓</span></span></div>
        <div className="hero-orbit" aria-hidden="true"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core"><Asterisk size={42} strokeWidth={1}/></div><span className="orbit-label">DESIGN<br/>×<br/>DEVELOP</span></div>
      </section>

      <section className="intro section-pad" id="about"><div className="section-label" data-reveal><span>01 / A LITTLE INTRO</span><span>THE PERSON BEHIND THE PIXELS</span></div><div className="intro-grid"><h2 data-reveal>Good digital work<br/>is <span>felt</span> before<br/>it&apos;s understood.</h2><div className="intro-copy" data-reveal><p>I’m a web developer focused on creating digital experiences that are useful, expressive and easy to navigate. My work sits at the intersection of WordPress development, interface design and the small details that make a website feel alive.</p><p>From a considered landing page to a guided e-commerce journey, I care about the complete experience — how it looks, how it moves and how it works.</p><a href="#contact" className="text-link">LET’S MAKE SOMETHING GOOD <ArrowUpRight size={15}/></a></div></div></section>

      <section className="expertise section-pad"><div className="section-label" data-reveal><span>02 / WHAT I DO</span><span>THOUGHTFUL FROM START TO FINISH</span></div><div className="expertise-list">{expertise.map((item,i)=><div className="expertise-item" key={item[0]} data-reveal><span className="exp-num">{item[0]}</span><button className="exp-trigger" onClick={()=>setOpenExp(openExp===i?null:i)}><span>{item[1]}</span>{openExp===i?<Minus size={18}/>:<Plus size={18}/>}</button><AnimatePresence initial={false}>{openExp===i&&<motion.p className="exp-desc" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>{item[2]}</motion.p>}</AnimatePresence></div>)}</div></section>

      <section className="work section-pad" id="work"><div className="section-label" data-reveal><span>03 / SELECTED WORK</span><span>A FEW THINGS I&apos;VE BEEN BUILDING</span></div><div className="work-heading" data-reveal><h2>Selected<br/><em>work.</em></h2><p>A mix of client work, explorations and ideas — each one an opportunity to make the digital feel a little more human.</p></div><div className="projects">{projects.map((p)=><article className="project-card" key={p.n}><a className={"project-visual "+p.tone} href={p.href} target={p.href==="#"?"_self":"_blank"} rel="noreferrer" aria-label={"View "+p.title}><div className="visual-top"><span>{p.n} / 03</span><span>{p.year}</span></div>{p.tone==="solar"?<div className="solar-art"><div className="sun-disc"/><div className="solar-panel"><i/><i/><i/><i/><i/><i/></div><span className="art-caption">ENERGY, MADE SIMPLE.</span></div>:p.tone==="orbit"?<div className="orbit-art"><div className="orbit-window"><div className="window-bar"><b/><b/><b/></div><div className="window-content"><span>ORBIT / 01</span><strong>Make space<br/>for good work.</strong><div className="window-line"/></div></div><div className="orbit-planet"/></div>:<div className="luxury-art"><span>THE GOOD<br/>LIFE, REIMAGINED.</span><div className="luxury-sphere"/><small>FORM / FUNCTION / FEELING</small></div>}<span className="project-open"><MoveUpRight size={19}/></span></a><div className="project-info"><div><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p></div><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div></section>

      <section className="skills section-pad"><div className="section-label" data-reveal><span>04 / THE TOOLKIT</span><span>TOOLS ARE ONLY AS GOOD AS THE THINKING</span></div><div className="skills-grid"><h2 data-reveal>Curious by<br/>nature. <em>Precise</em><br/>by practice.</h2><div className="skill-cloud" data-reveal>{skills.map((s,i)=><span key={s} style={{"--i":i} as React.CSSProperties}>{s}</span>)}</div></div></section>

      <section className="experience section-pad"><div className="section-label" data-reveal><span>05 / EXPERIENCE</span><span>ALWAYS LEARNING, ALWAYS REFINING</span></div><div className="experience-row" data-reveal><span className="exp-period">2022 — NOW</span><div><h3>WordPress Developer</h3><p>Independent / Project-based</p></div><span className="exp-detail">3+ YEARS OF HANDS-ON BUILDING</span></div><div className="experience-note" data-reveal>Good work comes from curiosity, iteration and caring about the details others might overlook.</div></section>

      <section className="contact section-pad" id="contact"><div className="section-label" data-reveal><span>06 / HAVE A GOOD ONE IN MIND?</span><span>THE NEXT CHAPTER STARTS HERE</span></div><div className="contact-main" data-reveal><h2>Let&apos;s make<br/>it <em>matter.</em></h2><button className="contact-arrow" onClick={copyEmail} aria-label="Copy email address"><ArrowUpRight size={36}/></button></div><div className="contact-bottom"><button className="email-copy" onClick={copyEmail}>{copied?"EMAIL COPIED":"HELLO@VRAJJADEJA.COM"} <span>{copied?"✓":"↗"}</span></button><p>Have a project, an idea or just want to say hello? My inbox is open.</p></div></section>

      <footer className="footer"><a className="footer-brand" href="#top">VJ<span>®</span></a><span>© 2026 VRAJ JADEJA</span><div className="footer-links"><a href="https://github.com/Vrajrajsinh-Jadeja" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={11}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={11}/></a><button onClick={()=>setNegative(!negative)}>{negative?<Sun size={12}/>:<Moon size={12}/>} {negative?"NORMAL MODE":"NEGATIVE MODE"}</button><a href="#top">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
