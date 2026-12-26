"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Menu, X, Plus, Send, Github, Linkedin, Copy, Check, Globe2, Asterisk } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: "01", name: "Solar Guided-Selling Configurator", kind: "CLIENT PROJECT", year: "2025", summary: "A guided solar buying journey that turns a monthly electricity bill into a recommended panel kit.", stack: ["WordPress", "WooCommerce", "PHP", "Elementor"], detail: "A step-by-step flow: monthly bill → estimated kW need → recommended panel kit → add to cart. The experience is designed to make a technical purchase easier to understand.", mark: "SOLAR", visual: "solar" },
  { id: "02", name: "Orbit OS", kind: "DIGITAL PRODUCT CONCEPT", year: "2025", summary: "A minimal operating-system landing experience for creators, built around clarity, motion and focus.", stack: ["WordPress", "Elementor", "CSS", "JavaScript"], detail: "A dark/light interface concept with restrained animation, a video-led section, pricing components and clear beta and waitlist journeys.", mark: "ORBIT", visual: "orbit" },
  { id: "03", name: "Zibbru Luxinpet", kind: "BRAND / E-COMMERCE DIRECTION", year: "2025", summary: "An editorial direction for a premium pet lifestyle brand, balancing warmth with restraint.", stack: ["WordPress", "Elementor", "E-commerce", "UI"], detail: "A luxury-inspired digital direction for product discovery, veterinary insights, lifestyle editorial and a considered shopping experience.", mark: "ZIBBRU", visual: "luxury" },
];

const experience = [
  { date: "2022 — PRESENT", role: "WordPress Developer", company: "Independent / Project-based", text: "Building and maintaining responsive WordPress websites, landing pages and e-commerce experiences. Working across Elementor, front-end styling, integrations and performance-focused implementation." },
  { date: "SELECTED WORK", role: "Web & Interface Projects", company: "Client and personal projects", text: "Designing and developing digital experiences from early structure through implementation, with attention to responsive behaviour, usability and maintainable code." },
];

const skillGroups = [
  { title: "CMS & E-COMMERCE", count: "04", items: ["WordPress", "Elementor", "WooCommerce", "WordPress themes"] },
  { title: "FRONT-END", count: "04", items: ["HTML", "CSS", "JavaScript", "Responsive design"] },
  { title: "DEVELOPMENT", count: "04", items: ["PHP", "Custom CSS", "Plugin integrations", "Website optimisation"] },
  { title: "DESIGN & WORKFLOW", count: "04", items: ["Figma", "UI layout", "SEO foundations", "Performance"] },
];

const labs = [
  { id: "01", title: "Interface systems", text: "Exploring grids, typography and reusable interface patterns.", type: "DESIGN" },
  { id: "02", title: "Motion studies", text: "Small experiments in scroll behaviour, transitions and interaction feedback.", type: "MOTION" },
  { id: "03", title: "WordPress workflows", text: "Testing lean builds, reusable components and practical site performance improvements.", type: "DEVELOPMENT" },
];

function DotField() {
  return <div className="dot-field" aria-hidden="true"><div className="dot-orb"><span /></div><i className="cross c1">+</i><i className="cross c2">+</i><i className="cross c3">+</i></div>;
}

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(0);
  const [activeSkill, setActiveSkill] = useState(0);
  const [expandedProject, setExpandedProject] = useState<string | null>("01");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([{ from: "bot", text: "Hi! I'm Vraj's portfolio assistant. Ask me about his WordPress work, skills or projects." }]);
  const [copied, setCopied] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker,.hero-title,.hero-summary,.hero-actions", { y: 24, opacity: 0, duration: 1, stagger: .12, ease: "power3.out", delay: .2 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const answerFor = (q: string) => {
    const s = q.toLowerCase();
    if (s.includes("project") || s.includes("work")) return "Selected work includes a solar guided-selling configurator, the Orbit OS landing-page concept and a luxury e-commerce direction for Zibbru Luxinpet. Open the Work section to explore each project.";
    if (s.includes("skill") || s.includes("stack") || s.includes("technology")) return "Vraj works with WordPress, Elementor, WooCommerce, HTML, CSS, JavaScript and PHP, with experience in responsive layouts, SEO foundations and website optimisation.";
    if (s.includes("experience") || s.includes("years")) return "Vraj has 3+ years of hands-on WordPress development experience, working on responsive websites, landing pages and e-commerce experiences.";
    if (s.includes("education") || s.includes("study")) return "Vraj completed a Bachelor of Vocation in Software Development at R. N. G. Patel Institute of Technology (2019–2022).";
    if (s.includes("contact") || s.includes("hire") || s.includes("available")) return "You can reach Vraj through his GitHub profile. For a professional enquiry, use the contact links at the bottom of this page.";
    return "I can help with questions about Vraj's projects, WordPress skills, experience or education. Try one of the suggested prompts below.";
  };
  const sendMessage = (value = chatInput) => {
    const q = value.trim(); if (!q) return;
    setMessages((m) => [...m, { from: "you", text: q }, { from: "bot", text: answerFor(q) }]); setChatInput("");
  };
  const copyProfile = async () => {
    try { await navigator.clipboard.writeText("https://github.com/Vrajrajsinh-Jadeja"); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); }
  };

  return (
    <main ref={root} className="portfolio" id="top">
      <div className="page-frame" aria-hidden="true" />
      <header className="site-header">
        <a href="#top" className="wordmark">VRAJRAJSINH<span>.JADEJA</span></a>
        <a href="#top" className="monogram" aria-label="Vrajrajsinh Jadeja home">VJ</a>
        <div className="header-right">
          <span className="availability"><i /> INDEPENDENT · INDIA</span>
          <button className="language active" aria-label="English language">EN</button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? <X size={17}/> : <Menu size={17}/>} <span>MENU</span></button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="menu-panel" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
          {["about","experience","skills","work","lab","contact"].map((id,i)=><button key={id} onClick={()=>scrollTo(id)}><span>0{i+1}</span>{id.toUpperCase()}<ArrowUpRight size={15}/></button>)}
        </motion.nav>}
      </AnimatePresence>

      <section className="hero-section" id="home">
        <DotField />
        <div className="hero-kicker"><span className="live-dot"/> PORTFOLIO / 2026 <span className="hero-kicker-right">WORDPRESS · WEB DEVELOPMENT · UI</span></div>
        <div className="hero-content">
          <div className="hero-title"><span>BUILDING</span><span className="outline-type">DIGITAL</span><span>EXPERIENCES<span className="period">.</span></span></div>
          <p className="hero-summary">I build thoughtful websites and digital experiences with WordPress, clean front-end code and a focus on how things look, feel and work.</p>
          <div className="hero-actions"><button className="button-light" onClick={()=>scrollTo("work")}>SEE PROJECTS <ArrowRight size={15}/></button><button className="button-dark" onClick={()=>scrollTo("contact")}>GET IN TOUCH <ArrowUpRight size={15}/></button></div>
        </div>
        <div className="hero-signature">VRAJRAJSINH JADEJA</div>
        <div className="hero-bottomline"><span>WORDPRESS DEVELOPER & DIGITAL CREATOR — 2026</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
      </section>

      <section className="ticker" aria-label="Areas of work"><div className="ticker-track"><span>DESIGN <b>✳</b> DEVELOP <b>✳</b> OPTIMISE <b>✳</b> BUILD <b>✳</b> DESIGN <b>✳</b> DEVELOP <b>✳</b> OPTIMISE <b>✳</b> BUILD <b>✳</b></span></div><p>THOUGHTFUL DIGITAL WORK, FROM FIRST IDEA TO FINAL DETAIL.</p></section>

      <section className="content-section about-section" id="about">
        <div className="section-index" data-reveal><span>[ 01 / 06 ] · ABOUT</span><span>THE PERSON BEHIND THE WORK</span></div>
        <h2 className="display-heading" data-reveal>FROM CODE TO <span className="outline-type">EXPERIENCE</span></h2>
        <p className="about-lead" data-reveal>I'm a WordPress developer who enjoys turning ideas into clear, useful and considered digital experiences. I work across website development, interface details and e-commerce journeys.</p>
        <button className="read-more" onClick={()=>setShowAbout(!showAbout)}><Plus size={16}/>{showAbout?"SHOW LESS":"READ MORE"}</button>
        <AnimatePresence>{showAbout && <motion.p className="about-extra" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>My approach combines practical development with an eye for visual consistency. I care about responsive behaviour, maintainable implementation, page speed and the small details that make a site feel complete.</motion.p>}</AnimatePresence>
        <div className="profile-panel" data-reveal><div className="panel-corner tl"/> <div className="panel-title">PROFILE / 001</div>
          {[["BASED IN","AHMEDABAD, INDIA"],["ROLE","WORDPRESS DEVELOPER"],["EXPERIENCE","3+ YEARS"],["FOCUS","WORDPRESS · FRONT-END · E-COMMERCE"],["EDUCATION","B.VOC · SOFTWARE DEVELOPMENT"]].map(([k,v])=><div className="profile-row" key={k}><span>{k}</span><strong>{v}</strong></div>)}
          <a className="panel-link" href="https://github.com/Vrajrajsinh-Jadeja" target="_blank" rel="noreferrer">VIEW GITHUB PROFILE <ArrowUpRight size={15}/></a>
        </div>
      </section>

      <section className="journey-section">
        <div className="journey-copy"><span className="micro-label">[ JOURNEY ] · LEARNING BY BUILDING</span><h2>3+ <span>YEARS</span></h2><p>Growing through hands-on projects, experimentation and a continued interest in better ways to build for the web.</p></div>
        <div className="journey-graphic" aria-hidden="true"><div className="journey-globe"><span className="globe-line l1"/><span className="globe-line l2"/><span className="globe-line l3"/><i className="globe-point"/></div><div className="journey-coord">23.0225° N<br/>72.5714° E</div></div>
      </section>

      <section className="content-section expertise-section" id="expertise">
        <div className="section-index" data-reveal><span>[ 02 / 06 ] · EXPERTISE</span><span>WHAT I BRING TO A PROJECT</span></div>
        <div className="expertise-grid">
          <article className="expertise-card" data-reveal><div className="diagram diagram-code"><span>&lt;/&gt;</span><i/><i/><i/></div><span className="micro-label">#01 · DEVELOPMENT</span><h3>WordPress<br/>development</h3><p>Responsive, manageable websites built with WordPress and Elementor, with attention to structure and performance.</p></article>
          <article className="expertise-card" data-reveal><div className="diagram diagram-design"><span>↗</span><i/><i/></div><span className="micro-label">#02 · INTERFACE</span><h3>Considered<br/>interfaces</h3><p>Clear layouts, consistent visual systems and thoughtful details across desktop and mobile.</p></article>
          <article className="expertise-card" data-reveal><div className="diagram diagram-shop"><span>□</span><i/><i/><i/></div><span className="micro-label">#03 · E-COMMERCE</span><h3>Simpler buying<br/>journeys</h3><p>WooCommerce experiences that help people discover products and move through a purchase with confidence.</p></article>
        </div>
      </section>

      <section className="content-section skills-section" id="skills">
        <div className="section-index" data-reveal><span>[ 03 / 06 ] · SKILLS</span><span>TOOLS, TECHNOLOGIES & PRACTICE</span></div>
        <h2 className="display-heading" data-reveal>THE <span className="outline-type">TOOLKIT</span></h2>
        <div className="skill-tabs">{skillGroups.map((g,i)=><button key={g.title} className={activeSkill===i?"selected":""} onClick={()=>setActiveSkill(i)}><span>{g.title}</span><small>{g.count}</small></button>)}</div>
        <div className="skill-display" key={activeSkill}><div className="skill-display-head"><span>{skillGroups[activeSkill].title}</span><span>SKILLS / 0{activeSkill+1}</span></div><div className="skill-tags">{skillGroups[activeSkill].items.map((s)=><span key={s}>{s}</span>)}</div><div className="skill-orbit" aria-hidden="true"><span/><span/><span/></div></div>
        <div className="expertise-words"><span className="micro-label">AREAS OF PRACTICE</span><p>Responsive development</p><p>Website structure & usability</p><p>Performance and optimisation</p><p>Search engine foundations</p><p>Continuous learning</p></div>
      </section>

      <section className="content-section experience-section" id="experience">
        <div className="section-index" data-reveal><span>[ 04 / 06 ] · EXPERIENCE</span><span>PROFESSIONAL PRACTICE</span></div>
        <h2 className="display-heading" data-reveal>WORKING WITH <span className="outline-type">PURPOSE</span></h2>
        <div className="experience-list">{experience.map((e,i)=><article className="experience-card" key={e.role} data-reveal><div className="experience-meta"><span>#{i+1}</span><span>{e.date}</span></div><h3>{e.role}</h3><div className="experience-company">{e.company}</div><p>{e.text}</p></article>)}</div>
        <div className="education-block" data-reveal><span className="micro-label">EDUCATION</span><div><span>2019 — 2022</span><h3>Bachelor of Vocation · Software Development</h3><p>R. N. G. Patel Institute of Technology</p><small>GRADE · 7.61 SPI</small></div></div>
      </section>

      <section className="impact-section">
        <div className="section-index"><span>[ 05 / 06 ] · APPROACH</span><span>WHAT GOOD WORK MEANS</span></div>
        <h2 className="display-heading">DETAILS MAKE THE <span className="outline-type">DIFFERENCE</span></h2>
        <div className="impact-grid"><div><strong>01</strong><p>Thoughtful structure and clear content hierarchy.</p></div><div><strong>02</strong><p>Responsive experiences across screen sizes.</p></div><div><strong>03</strong><p>Maintainable WordPress builds and practical workflows.</p></div><div><strong>04</strong><p>Performance, usability and the details that build trust.</p></div></div>
      </section>

      <section className="content-section work-section" id="work">
        <div className="section-index" data-reveal><span>[ 06 / 06 ] · SELECTED WORK</span><span>PROJECTS & EXPLORATIONS</span></div>
        <h2 className="display-heading" data-reveal>SELECTED <span className="outline-type">PROJECTS</span></h2>
        <div className="projects-list">{projects.map((p)=><article className="project-entry" key={p.id}>
          <button className="project-toggle" onClick={()=>setExpandedProject(expandedProject===p.id?null:p.id)} aria-expanded={expandedProject===p.id}>
            <span className="project-number">{p.id}</span><span className="project-title-wrap"><small>{p.kind} · {p.year}</small><strong>{p.name}</strong><em>{p.summary}</em></span><span className="project-plus">{expandedProject===p.id?"−":"+"}</span>
          </button>
          <AnimatePresence>{expandedProject===p.id && <motion.div className="project-detail" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>
            <div className={"project-art "+p.visual}><span>{p.mark}</span><i/><i/><i/><b>VJ / PROJECT {p.id}</b></div>
            <div className="project-detail-copy"><p>{p.detail}</p><div className="project-stack">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div>
          </motion.div>}</AnimatePresence>
        </article>)}</div>
        <div className="all-projects"><span>SELECTED PROJECTS · 03</span><button onClick={()=>setExpandedProject(expandedProject===null?"01":null)}>EXPLORE THE WORK <ArrowRight size={25}/></button></div>
      </section>

      <section className="lab-section" id="lab">
        <div className="section-index"><span>[ 07 / 07 ] · LAB</span><span>EXPERIMENTS & PROCESS</span></div>
        <div className="lab-head"><div><span className="micro-label">TEST / LEARN / REFINE</span><h2>THE <span className="outline-type">LAB</span></h2><p>Small explorations that keep the process curious.</p></div><Asterisk size={62} strokeWidth={1}/></div>
        <div className="lab-list">{labs.map(l=><article key={l.id}><span>{l.id}</span><div><small>{l.type}</small><h3>{l.title}</h3><p>{l.text}</p></div><ArrowUpRight size={20}/></article>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-index"><span>[ CONTACT ] · OPEN FOR CONVERSATION</span><span>LET'S BUILD SOMETHING USEFUL</span></div>
        <h2>HAVE A PROJECT?<br/><span className="outline-type">LET'S TALK.</span></h2>
        <p className="contact-intro">Have an idea, a website to build or a challenge to solve? Start a conversation.</p>
        <div className="contact-links"><a href="https://github.com/Vrajrajsinh-Jadeja" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={13}/></a><button onClick={copyProfile}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?"PROFILE LINK COPIED":"COPY GITHUB LINK"}</button></div>
        <div className="assistant-shell">
          <div className="assistant-head"><div className="assistant-mark">VJ</div><div><strong>PORTFOLIO ASSISTANT</strong><span><i/> ONLINE · LOCAL ANSWERS</span></div><button onClick={()=>setChatOpen(!chatOpen)}>{chatOpen?"MINIMISE":"OPEN ASSISTANT"} <ArrowUpRight size={13}/></button></div>
          {chatOpen && <div className="assistant-chat"><div className="chat-messages">{messages.map((m,i)=><div key={i} className={"chat-message "+m.from}><small>{m.from==="bot"?"VJ / BOT":"YOU"}</small><p>{m.text}</p></div>)}</div><div className="chat-suggestions">{["His projects","His tech stack","His experience","Education"].map(q=><button key={q} onClick={()=>sendMessage(q)}>{q.toUpperCase()}</button>)}</div><form className="chat-input" onSubmit={e=>{e.preventDefault();sendMessage();}}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Ask about projects, skills..." aria-label="Ask the portfolio assistant"/><button type="submit" aria-label="Send message"><Send size={17}/></button></form></div>}
        </div>
      </section>

      <footer className="site-footer"><div className="footer-art"><div className="footer-wave"/></div><div className="footer-name">VRAJRAJSINH JADEJA</div><div className="footer-bottom"><span>WORDPRESS DEVELOPER · INDIA</span><span>© 2026 · BUILT WITH INTENT</span><a href="#top">BACK TO TOP ↑</a></div></footer>
      <button className="floating-mark" onClick={()=>scrollTo("top")} aria-label="Back to top">VJ<span>•</span></button>
    </main>
  );
}
