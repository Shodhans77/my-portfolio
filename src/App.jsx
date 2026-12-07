import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./App.css";

const projects = [
  {
    slug: "clearwater",
    number: "01",
    name: "ClearWater",
    subtitle: "Remote water purifier management",
    description:
      "A connected purifier management prototype exploring device telemetry, alerts, service workflows, and customer and provider dashboards.",
    status: "Prototype",
    tags: ["React", "Express", "PostgreSQL", "ESP32"],
    repo: "https://github.com/Shodhans77/clearwater-water-purifier-management",
    detail:
      "ClearWater brings purifier monitoring and service workflows into one place. The public repository includes a React client, Express API, PostgreSQL and Prisma schema, and ESP32 firmware. It is an engineering prototype; real hardware and production flows still need validation.",
    accent: "aqua",
  },
  {
    slug: "signspeak",
    number: "02",
    name: "SignSpeak",
    subtitle: "Sign language to text",
    description:
      "A real-time sign-language-to-text project using computer vision, designed to work without extra hardware.",
    status: "Public project",
    tags: ["Python", "Computer vision"],
    repo: "https://github.com/Shodhans77/SignSpeak",
    detail:
      "SignSpeak explores accessible communication through real-time hand-sign recognition and text output. The repository describes a computer-vision approach that does not require dedicated hardware.",
    accent: "violet",
  },
  {
    slug: "murmur-secure-chat",
    number: "03",
    name: "Murmur",
    subtitle: "Private real-time chat",
    description:
      "A safer chat experience with authenticated rooms and private media sharing.",
    status: "Public project",
    tags: ["JavaScript", "Real-time", "Privacy"],
    repo: "https://github.com/Shodhans77/murmur-secure-chat",
    detail:
      "Murmur focuses on private communication. Its public repository describes real-time chat with authenticated rooms and private media.",
    accent: "amber",
  },
  {
    slug: "realtime-chat",
    number: "04",
    name: "Real-time Chat",
    subtitle: "Instant messaging web app",
    description:
      "A responsive chat application built around instant messaging and a straightforward user experience.",
    status: "Public project",
    tags: ["JavaScript", "Web app", "Messaging"],
    repo: "https://github.com/Shodhans77/realtime-chat_app",
    detail:
      "This project explores real-time conversations through a modern, responsive interface. The repository highlights instant messaging and a simple, user-friendly experience.",
    accent: "blue",
  },
];

const skillGroups = [
  {
    title: "Web & software",
    items: ["JavaScript", "TypeScript", "React", "HTML", "CSS", "Node.js", "Express"],
  },
  { title: "Applied computing", items: ["Python", "Computer vision", "Power BI"] },
  { title: "Electronics & IoT", items: ["ESP32", "Sensors", "Connected devices"] },
  { title: "Tools & workflow", items: ["Git", "GitHub", "Responsive UI", "Problem solving"] },
];

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Skills", "/skills"],
  ["Education", "/education"],
  ["Contact", "/contact"],
];

function getRoute(pathname = window.location.pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const projectMatch = path.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) return { page: "project", slug: projectMatch[1] };
  const page = path === "/" ? "home" : path.slice(1);
  return { page, slug: "" };
}

function LocalLink({ to, onNavigate, className, children, ...props }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        onNavigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function IntroScene({ onFinish, onNavigate, reducedMotion }) {
  const [opening, setOpening] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = () => {
    if (opening) return;
    if (reducedMotion) {
      onFinish();
      return;
    }
    setOpening(true);
    timer.current = window.setTimeout(onFinish, 1450);
  };

  const choosePage = (path) => {
    onNavigate(path);
    onFinish();
  };

  return (
    <motion.main
      className={`intro-curtain${opening ? " is-opening" : ""}`}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reducedMotion ? 0 : 0.18 } }}
      aria-label="Portfolio curtain intro"
    >
      <div className="curtain-panel curtain-left" aria-hidden="true" />
      <div className="curtain-panel curtain-right" aria-hidden="true" />
      <div className="curtain-valance" aria-hidden="true" />
      <div className="curtain-progress" aria-hidden="true"><i /></div>

      {menuOpen && (
        <nav className="curtain-menu" aria-label="Portfolio pages">
          {navItems.map(([label, path]) => <button key={path} type="button" onClick={() => choosePage(path)}>{label}<span aria-hidden="true">↗</span></button>)}
        </nav>
      )}

      <div className="curtain-controls">
        <div className="curtain-start-group">
          <div className="curtain-character-orb" aria-hidden="true">
            <svg className="curtain-character" viewBox="0 0 52 56">
              <ellipse cx="26" cy="51" rx="13" ry="2.5" fill="#080d22" opacity=".55" />
              <path d="M16 20c0-8 4-13 10-13s10 5 10 13v2H16z" fill="#f5f6ff" stroke="#c6d1ff" strokeWidth="1.5" />
              <rect x="17" y="16" width="18" height="13" rx="6.5" fill="#707ce0" stroke="#dce2ff" strokeWidth="1.5" />
              <circle cx="23" cy="22" r="1.4" fill="#fff" /><circle cx="29" cy="22" r="1.4" fill="#fff" />
              <path d="M18 30q8-4 16 0l3 13q-11 4-22 0z" fill="#edf0ff" stroke="#c6d1ff" strokeWidth="1.5" />
              <circle cx="26" cy="35" r="3" fill="#e5aa79" />
              <path d="m18 32-5 8m21-8 5 7M21 43l-2 7m12-7 2 7" fill="none" stroke="#d7defd" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M21 50h-4m17 0h-4" stroke="#f3c6a4" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M26 7V3" stroke="#d7defd" strokeWidth="1.5" strokeLinecap="round" /><circle cx="26" cy="2" r="2" fill="#f3c6a4" />
            </svg>
          </div>
          <button className="curtain-start" type="button" onClick={start} disabled={opening}>
            <span>You’re here</span><strong>{opening ? "Opening" : "Start"}</strong>
          </button>
          <button className="curtain-menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen}>
            <span className="menu-lines" aria-hidden="true"><i /><i /></span> Menu
          </button>
        </div>
      </div>
      <button className="curtain-skip" type="button" onClick={onFinish}>Skip intro <span aria-hidden="true">↗</span></button>
    </motion.main>
  );
}

function SiteHeader({ route, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <LocalLink to="/" onNavigate={onNavigate} className="brand" aria-label="Shodhan Shetty home">
        <span className="brand-mark">S<span>.</span></span>
        <span className="brand-name">SHODHAN <small>S. SHETTY</small></span>
      </LocalLink>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span /><span />
      </button>
      <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
        {navItems.map(([label, href]) => {
          const active = route.page === (href === "/" ? "home" : href.slice(1)) || (href === "/projects" && route.page === "project");
          return (
            <LocalLink
              key={href}
              to={href}
              onNavigate={(target) => { setMenuOpen(false); onNavigate(target); }}
              className={active ? "nav-link active" : "nav-link"}
              aria-current={active ? "page" : undefined}
            >
              {label}
            </LocalLink>
          );
        })}
      </nav>
    </header>
  );
}

function PageHeading({ kicker, title, description }) {
  return (
    <div className="page-heading">
      <span className="eyebrow"><i /> {kicker}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}

function Arrow() { return <span className="arrow" aria-hidden="true">↗</span>; }

function ProjectCard({ project, onNavigate }) {
  return (
    <motion.article className={`project-card accent-${project.accent}`} whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
      <div className="project-card-top"><span className="project-number">{project.number} / 04</span><span className="project-status"><i />{project.status}</span></div>
      <div className="project-graphic" aria-hidden="true">
        <div className="graphic-orbit orbit-one" /><div className="graphic-orbit orbit-two" />
        <span className="graphic-symbol">{project.slug === "clearwater" ? "≈" : project.slug === "signspeak" ? "⌁" : project.slug === "murmur-secure-chat" ? "◌" : "⌘"}</span>
        <span className="graphic-label">FIELD NOTE {project.number}</span>
      </div>
      <h2>{project.name}</h2>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-description">{project.description}</p>
      <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      <div className="project-actions">
        <LocalLink to={`/projects/${project.slug}`} onNavigate={onNavigate} className="text-link">Project details <Arrow /></LocalLink>
        <a className="icon-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}>GitHub <Arrow /></a>
      </div>
    </motion.article>
  );
}

function HomePage({ onNavigate }) {
  return (
    <>
      <section className="home-hero">
        <div className="home-copy">
          <span className="eyebrow"><i /> ELECTRONICS × SOFTWARE</span>
          <h1>Ideas that<br /><span>connect</span> to the real world.</h1>
          <p className="home-intro">I’m Shodhan S. Shetty — an ECE student exploring software, computer vision, and connected devices through hands-on projects.</p>
          <div className="hero-actions">
            <LocalLink to="/projects" onNavigate={onNavigate} className="button-primary">Explore my projects <Arrow /></LocalLink>
            <LocalLink to="/about" onNavigate={onNavigate} className="button-quiet">A little about me <span aria-hidden="true">↓</span></LocalLink>
          </div>
          <div className="hero-meta"><span><i className="status-dot" /> Currently learning & building</span><span className="meta-divider" /><span>ECE · Class of 2027</span></div>
        </div>
        <div className="portrait-stage">
          <div className="portrait-scan" aria-hidden="true" />
          <div className="portrait-frame"><img src="/shodhan-portrait.webp" alt="Portrait of Shodhan S. Shetty" /></div>
          <span className="portrait-corner corner-a" /><span className="portrait-corner corner-b" />
          <div className="portrait-caption"><span className="caption-pulse" /> HUMAN / ENGINEER <small>IDENTITY VERIFIED</small></div>
          <div className="portrait-coordinate" aria-hidden="true">13°02′N<br />74°58′E</div>
        </div>
        <div className="hero-bottomline"><span>01 / 06</span><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
      </section>
      <section className="home-projects section-shell">
        <div className="section-intro"><div><span className="eyebrow"><i /> SELECTED BUILDS</span><h2>Made to work<br />beyond the screen.</h2></div><LocalLink to="/projects" onNavigate={onNavigate} className="text-link">All projects <Arrow /></LocalLink></div>
        <div className="featured-grid">{projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} onNavigate={onNavigate} />)}</div>
      </section>
      <section className="home-next section-shell"><span className="eyebrow"><i /> WHAT I’M ABOUT</span><p>Curious about the space where <strong>electronics</strong>, <strong>software</strong>, and <strong>everyday problems</strong> meet.</p><LocalLink to="/about" onNavigate={onNavigate} className="button-outline">Meet Shodhan <Arrow /></LocalLink></section>
    </>
  );
}

function AboutPage({ onNavigate }) {
  return (
    <section className="page-shell">
      <PageHeading kicker="THE PERSON BEHIND THE BUILDS" title={<>Curiosity, then<br /><span>make it real.</span></>} description="A little about how I think, what I’m learning, and the kind of problems I enjoy working on." />
      <div className="about-layout">
        <div className="about-photo"><img src="/shodhan-portrait.webp" alt="Shodhan S. Shetty" /><span className="photo-note">SHODHAN S. SHETTY / 2026</span></div>
        <div className="about-story">
          <span className="eyebrow"><i /> HELLO, I’M SHODHAN</span>
          <h2>I like building things that bring ideas and people together.</h2>
          <p>I’m an Electronics and Communication Engineering student with a growing interest in software development and applied AI. My projects let me explore that mix—from real-time web apps to computer vision and connected-device ideas.</p>
          <p>I learn by building, testing ideas, and improving them one step at a time. I’m especially drawn to practical technology: tools that make communication easier, systems easier to understand, or everyday tasks a little smarter.</p>
          <LocalLink to="/education" onNavigate={onNavigate} className="text-link">My education <Arrow /></LocalLink>
        </div>
      </div>
      <div className="about-values"><div><span>01</span><h3>Build to learn</h3><p>I turn new concepts into small working projects and keep iterating.</p></div><div><span>02</span><h3>Think across disciplines</h3><p>Electronics gives me one lens; software lets me connect the wider system.</p></div><div><span>03</span><h3>Stay curious</h3><p>I’m open to collaboration, feedback, and new ways to solve a problem.</p></div></div>
    </section>
  );
}

function ProjectsPage({ onNavigate }) {
  return <section className="page-shell"><PageHeading kicker="PUBLIC REPOSITORIES ONLY" title={<>A few things<br /><span>I’ve been making.</span></>} description="Small, real builds across connected devices, computer vision, and web apps. Each project has its own notes and source link." /><div className="projects-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} onNavigate={onNavigate} />)}</div></section>;
}

function ProjectDetailPage({ project, onNavigate }) {
  if (!project) return <NotFoundPage onNavigate={onNavigate} />;
  return (
    <section className="page-shell detail-shell">
      <LocalLink to="/projects" onNavigate={onNavigate} className="back-link">← All projects</LocalLink>
      <div className={`detail-banner accent-${project.accent}`}><span>PROJECT / {project.number}</span><div className="detail-emblem" aria-hidden="true">{project.slug === "clearwater" ? "≈" : project.slug === "signspeak" ? "⌁" : project.slug === "murmur-secure-chat" ? "◌" : "⌘"}</div><span>{project.status.toUpperCase()}</span></div>
      <div className="detail-title"><span className="eyebrow"><i /> {project.subtitle}</span><h1>{project.name}<span>.</span></h1><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><a className="button-primary" href={project.repo} target="_blank" rel="noreferrer">View public source <Arrow /></a></div>
      <div className="detail-notes"><div><span className="eyebrow"><i /> PROJECT NOTES</span><h2>What it explores</h2></div><p>{project.detail}</p></div>
      <div className="detail-next"><span>UP NEXT</span><LocalLink to="/projects" onNavigate={onNavigate} className="text-link">Back to all projects <Arrow /></LocalLink></div>
    </section>
  );
}

function SkillsPage() {
  return <section className="page-shell"><PageHeading kicker="TOOLS I’M LEARNING BY USING" title={<>Skills in<br /><span>progress.</span></>} description="A practical toolkit I’m building through coursework and personal projects. I’m still learning, and I like it that way." /><div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-card" key={group.title}><span className="skill-index">0{index + 1}</span><h2>{group.title}</h2><div className="tag-row">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div><div className="skills-note"><span className="eyebrow"><i /> ALWAYS IN MOTION</span><p>My toolkit changes as I take on new problems. I focus on understanding the fundamentals and using the right tool for the project.</p></div></section>;
}

function EducationPage() {
  return <section className="page-shell"><PageHeading kicker="LEARNING PATH" title={<>The foundation<br /><span>behind the work.</span></>} description="Studying how communication systems work, while exploring what I can build with software." /><article className="education-card"><div className="education-mark" aria-hidden="true">Y</div><div className="education-year">EXPECTED 2027</div><span className="eyebrow"><i /> UNDERGRADUATE</span><h2>Bachelor of Engineering</h2><h3>Electronics and Communication Engineering</h3><p>Yenepoya Institute of Technology</p><span className="education-track">ECE · SOFTWARE · CONNECTED SYSTEMS</span></article><div className="education-footnote"><span className="eyebrow"><i /> CURRENT FOCUS</span><p>Bringing my electronics background together with web development, computer vision, and IoT projects.</p></div></section>;
}

function ContactPage() {
  return <section className="page-shell contact-shell"><PageHeading kicker="OPEN CHANNEL" title={<>Let’s make<br /><span>something useful.</span></>} description="Have a project idea, an opportunity, or just want to talk about technology? Reach out." /><div className="contact-panel"><a href="mailto:shodhan.s77@gmail.com" className="contact-email"><span>EMAIL</span><strong>shodhan.s77@gmail.com</strong><Arrow /></a><div className="contact-socials"><a href="https://github.com/Shodhans77" target="_blank" rel="noreferrer"><span>GitHub</span><span>@Shodhans77 <Arrow /></span></a><a href="https://www.instagram.com/_shodhan__/" target="_blank" rel="noreferrer"><span>Instagram</span><span>@_shodhan__ <Arrow /></span></a></div></div><p className="contact-signoff">Thanks for stopping by. <span>— Shodhan</span></p></section>;
}

function NotFoundPage({ onNavigate }) {
  return <section className="page-shell not-found"><span className="eyebrow"><i /> ROUTE NOT FOUND</span><h1>We lost that signal.</h1><LocalLink to="/" onNavigate={onNavigate} className="button-primary">Return home <Arrow /></LocalLink></section>;
}

function SiteFooter({ onNavigate, onReplay }) {
  return <footer className="site-footer"><LocalLink to="/" onNavigate={onNavigate} className="footer-brand">S<span>.</span></LocalLink><span>© {new Date().getFullYear()} SHODHAN S. SHETTY</span><button onClick={onReplay} type="button">Replay intro <span aria-hidden="true">↻</span></button></footer>;
}

function App() {
  const reducedMotion = useReducedMotion();
  const [route, setRoute] = useState(() => getRoute());
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem("shodhan-portfolio-curtain-v4"));

  useEffect(() => {
    const handlePopState = () => setRoute(getRoute());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (path) => {
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setRoute(getRoute(path));
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  const finishIntro = () => {
    sessionStorage.setItem("shodhan-portfolio-curtain-v4", "1");
    setShowIntro(false);
  };

  const replayIntro = () => {
    sessionStorage.removeItem("shodhan-portfolio-curtain-v4");
    setShowIntro(true);
  };

  const project = projects.find((item) => item.slug === route.slug);
  let page;
  switch (route.page) {
    case "home": page = <HomePage onNavigate={navigate} />; break;
    case "about": page = <AboutPage onNavigate={navigate} />; break;
    case "projects": page = <ProjectsPage onNavigate={navigate} />; break;
    case "project": page = <ProjectDetailPage project={project} onNavigate={navigate} />; break;
    case "skills": page = <SkillsPage />; break;
    case "education": page = <EducationPage />; break;
    case "contact": page = <ContactPage />; break;
    default: page = <NotFoundPage onNavigate={navigate} />;
  }

  return (
    <div className="site-frame">
      <AnimatePresence>{showIntro && <IntroScene key="intro" onFinish={finishIntro} onNavigate={navigate} reducedMotion={reducedMotion} />}</AnimatePresence>
      <motion.div className="site-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 0.35 }}>
        <div className="ambient-glow" aria-hidden="true" />
        <SiteHeader route={route} onNavigate={navigate} />
        <AnimatePresence mode="wait"><motion.div key={`${route.page}-${route.slug}`} className="page-transition" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: reducedMotion ? 0 : 0.3 }}>{page}</motion.div></AnimatePresence>
        <SiteFooter onNavigate={navigate} onReplay={replayIntro} />
      </motion.div>
    </div>
  );
}

export default App;
