import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Sparkles,
  Brain,
  Code2,
  Layers3,
  GraduationCap,
  Trophy,
  Award,
  BriefcaseBusiness,
  Check,
  Plus,
  MoveHorizontal,
  Pause,
  Play,
  ChevronDown,
  Copy,
  Mouse,
  Terminal,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  projects,
  skillGroups,
  education,
  linkedinUrl,
  resumeUrl,
  githubUrl,
  interests,
  experience,
  achievements,
  email,
} from "@/lib/portfolio-data";
import { ProjectVisual } from "@/components/project-visual";

const NeuralScene = lazy(() => import("@/components/neural-scene"));
const navigation = ["Home", "Projects", "About", "Skills", "Experience", "Awards"];
const title = "Pranavi Mallareddy — AI & Machine Learning Engineer";
const description =
  "Explore Pranavi Mallareddy’s AI projects, from contract extraction with RAG to brain tumor segmentation with computer vision.";
const external = { target: "_blank", rel: "noopener noreferrer" };
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#050810" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Pranavi Mallareddy",
          jobTitle: "AI & Machine Learning Engineer",
          alumniOf: { "@type": "CollegeOrUniversity", name: "MVSR Engineering College" },
          knowsAbout: interests,
          sameAs: [githubUrl, linkedinUrl],
        }),
      },
    ],
  }),
  component: Portfolio,
});

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Pranavi Mallareddy home">
      <svg viewBox="0 0 64 36" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M1 33 7 3h14a10 10 0 0 1 0 20H11L9 33zM12 16h8a3 3 0 0 0 0-6h-7Z"
        />
        <path d="M26 33 32 3h7l5 14L55 3h8l-6 30h-8l3-16-10 12-5-12-3 16Z" />
      </svg>
      <i />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const scroll = () => {
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.33) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2)
        current = "contact";
      setActive(current);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) setOpen(false);
      }}
    >
      <div className="wrap nav-bar">
        <Logo />
        <button
          className="mobile-toggle"
          ref={toggle}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" className={open ? "open" : ""} aria-label="Main">
          {navigation.map((name) => {
            const id = name === "Awards" ? "achievements" : name.toLowerCase();
            return (
              <a key={id} href={"#" + id} aria-current={id === active ? "location" : undefined}>
                {name}
              </a>
            );
          })}
        </nav>
        <a className="button talk" href="#contact">
          Let’s talk <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href={githubUrl} {...external} aria-label="GitHub">
        <Github />
      </a>
      <a href={linkedinUrl} {...external} aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={"mailto:" + email} aria-label="Email Pranavi">
        <Mail />
      </a>
    </div>
  );
}

function Artwork() {
  const [paused, setPaused] = useState(true);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  return (
    <div className={ready ? "artwork ready" : "artwork"}>
      <div className="sky" aria-hidden="true" />
      <div className="orbit orbit-one" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="orbit orbit-two" aria-hidden="true">
        <i />
      </div>
      <div className="art-frame">
        <img
          className="poster"
          src="/flow.webp"
          alt=""
          width="950"
          height="950"
          fetchPriority="high"
        />
        <Suspense fallback={null}>
          <NeuralScene paused={paused} onReady={onReady} />
        </Suspense>
      </div>
      {ready && (
        <div className="art-controls">
          <span>
            <MoveHorizontal size={17} /> Drag to rotate
          </span>
          <button
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-inner">
        <div className="intro">
          <span className="status">
            <i />
            Open to opportunities
          </span>
          <h1>
            Pranavi <br />
            <span>Mallareddy.</span>
          </h1>
          <p className="role">
            <Terminal aria-hidden="true" />
            AI &amp; Machine Learning Engineer
          </p>
          <p className="summary-copy">
            I build AI tools that find clauses in contracts, detect tumors in MRI scans, and turn
            complex data into clear answers.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              View projects <ArrowDown />
            </a>
            <a className="button" href={resumeUrl} download>
              <Download />
              Download résumé
            </a>
          </div>
          <Socials />
        </div>
        <Artwork />
        <a href="#projects" className="scroll-hint">
          <Mouse size={17} />
          Scroll to explore
          <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}

function Heading({ label, children }: { label: string; children: string }) {
  return (
    <div className="heading">
      <div className="eyebrow">{label}</div>
      <h2>
        {children}
        <span>.</span>
      </h2>
    </div>
  );
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Projects() {
  return (
    <section className="section wrap" id="projects">
      <div className="section-line">
        <Heading label="Portfolio">Selected projects</Heading>
        <a href={githubUrl + "?tab=repositories"} {...external} className="text-link">
          <Github size={17} />
          More on GitHub
          <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="projects">
        {projects.map((project) => {
          const featured = project.id === "contract";
          const action = featured
            ? "View live app"
            : project.id === "business"
              ? "View code"
              : "View project";
          return (
            <article className={featured ? "project featured" : "project"} key={project.id}>
              <ProjectVisual id={project.id} />
              <div className="project-copy">
                <div className="category">
                  {featured ? (
                    <>
                      <Sparkles size={15} />
                      Featured project<span> / </span>
                      {project.date}
                    </>
                  ) : (
                    project.category
                  )}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Tags items={featured ? project.tags : project.tags.slice(0, 4)} />
                <div className="project-actions">
                  <a
                    href={project.link}
                    {...external}
                    className={featured ? "button primary" : "text-link"}
                  >
                    {action}
                    <ArrowUpRight size={17} />
                  </a>
                  <Dialog>
                    <DialogTrigger
                      className="text-link details-link"
                      aria-label={"Details for " + project.title}
                    >
                      Details <Plus size={16} />
                    </DialogTrigger>
                    <DialogContent className="project-dialog">
                      <div className="category">
                        {project.category}
                        {featured && " / " + project.date}
                      </div>
                      <DialogTitle className="dialog-title">{project.title}</DialogTitle>
                      <DialogDescription className="dialog-description">
                        {project.detail}
                      </DialogDescription>
                      <ul className="outcomes">
                        {project.outcomes.map((outcome) => (
                          <li key={outcome}>
                            <Check size={16} />
                            {outcome}
                          </li>
                        ))}
                      </ul>
                      <Tags items={project.tags} />
                      <a className="button primary" href={project.link} {...external}>
                        {action}
                        <ArrowUpRight />
                      </a>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section wrap" id="about">
      <div className="bio">
        <div>
          <Heading label="About me">Hi, I’m Pranavi</Heading>
          <p>
            I studied computer science with a focus on data science at MVSR Engineering College. I
            like working at the intersection of <strong>computer vision</strong> and{" "}
            <strong>generative AI</strong>.
          </p>
          <p>
            My projects start with a question. Can a model outline a tumor in an MRI? Can a reader
            find a renewal clause without going through an entire contract? Those questions shape
            how I choose a model and design the interface around it.
          </p>
          <details id="research">
            <summary>
              Research interests <ChevronDown size={18} />
            </summary>
            <Tags items={interests} />
          </details>
        </div>
        <div className="education">
          <h3>
            <GraduationCap />
            Education
          </h3>
          <div className="school">
            <div>
              <h4>MVSR Engineering College</h4>
              <p>Computer Science (Data Science) · 2022–2026</p>
            </div>
            <strong>
              9.60<small>CGPA</small>
            </strong>
          </div>
          {education.map((item) => (
            <div key={item.level} className="school">
              <div>
                <h4>{item.school}</h4>
                <p>
                  {item.level} · {item.place}
                </p>
              </div>
              <strong>
                {item.score}
                <small>CGPA</small>
              </strong>
            </div>
          ))}
        </div>
      </div>
      <div className="stats">
        {[
          [projects.length, "Featured projects"],
          [experience.length, "Internships"],
          [achievements.length, "Achievements"],
          ["20+", "Technologies explored"],
        ].map(([n, label]) => (
          <div key={label}>
            <strong>{n}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section wrap split">
      <Heading label="Skills">My toolkit</Heading>
      <div className="toolkit">
        {skillGroups.map((group, i) => {
          const Icon = [Sparkles, Code2, Brain, Layers3][i] ?? Code2;
          return (
            <div key={group.title}>
              <h3>
                <Icon />
                {group.title}
              </h3>
              <Tags items={group.items} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section wrap split">
      <Heading label="Internships">Experience</Heading>
      <div className="timeline">
        {experience.map(({ title, organization, date, detail }) => (
          <article key={title}>
            <div className="category">
              <BriefcaseBusiness size={15} />
              {date}
            </div>
            <h3>{title}</h3>
            <h4>{organization}</h4>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Awards() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="achievements" className="section wrap">
      <Heading label="Achievements">Awards &amp; recognition</Heading>
      <ul id="honors" className="honors">
        {achievements.slice(0, expanded ? achievements.length : 4).map(([name, award], i) => {
          const Icon = i === 0 ? GraduationCap : i % 2 ? Trophy : Award;
          return (
            <li key={name}>
              <Icon />
              <div>
                <h3>{name}</h3>
                <p>{award}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <button
        className="text-link more"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls="honors"
      >
        {expanded ? "Show fewer awards" : `View all ${achievements.length} awards`}
        <ChevronDown size={17} />
      </button>
    </section>
  );
}

function Contact() {
  const [copyStatus, setStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
  };
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <span className="status">
          <i />
          Open to opportunities
        </span>
        <h2>
          Let’s <span>talk.</span>
        </h2>
        <p>Have an AI project, research opportunity or role in mind?</p>
        <div className="email">
          <a href={"mailto:" + email}>
            {email}
            <ArrowUpRight />
          </a>
          <button aria-label="Copy email address" title="Copy email address" onClick={copy}>
            {copyStatus === "Email copied" ? <Check /> : <Copy />}
          </button>
        </div>
        <span className="copy-status" role="status">
          {copyStatus}
        </span>
        <div className="actions">
          <a href={linkedinUrl} {...external} className="button">
            <Linkedin />
            LinkedIn
          </a>
          <a href={resumeUrl} download className="button">
            <Download />
            Résumé
          </a>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Awards />
        <Contact />
      </main>
      <footer className="wrap">
        <Logo />
        <span>© {new Date().getFullYear()} Pranavi Mallareddy</span>
        <Socials />
        <a href="#home" className="to-top" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </footer>
    </>
  );
}
