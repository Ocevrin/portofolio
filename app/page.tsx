"use client";

import { useState, useEffect, useSyncExternalStore, MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaPlay,
  FaExternalLinkAlt,
  FaTimes,
} from "react-icons/fa";
import IdCardLanyard from "./IdCardLanyard";
import DotWave from "./DotWave";
import Navbar from "./Navbar";

// Data dummy untuk workexperience Projects, Certificates, dan Tech Stack
const workExperiences = [
  {
    role: "Full-Stack Web Developer Intern",
    company: "Karanganyar Regency Communication and Informatics Office",
    period: "Feb 2025 - Apr 2025",
    logo: "/work/diskominfo.png", // Letakkan gambar logo di folder public/
    description: "Built and maintained village information systems with WordPress and fullstack web technology, including responsive UI/UX design, API integration, and performance optimization.",
  },
  {
    role: "Freelance Web Developer",
    company: "-",
    period: "2024 - Present",
    logo: "/work/freelance.png", // Letakkan gambar logo di folder public/
    description: "Build custom web applications for clients with Laravel, React.js, Next.js, SQL, and WordPress, matched to their business needs.",
  },
];

const projectsData = [
  {
    id: "corvid",
    title: "Corvid",
    category: "Web3 AI Trading",
    desc: "AI trading toolkit on Robinhood Chain: follow smart-money wallets, check token risk, and swap from your own wallet.",
    image: "/projects/corvid.webp",
    webLink: "https://corvidagent.com/",
    repoLink: "https://github.com/CorvidProject/Corvid",
    techs: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "viem", "WebGL"],
    features: ["Live token terminal", "Token risk check", "Smart wallet leaderboard", "Agent builder with simulation and alerts"]
  },
  {
    id: "nexa",
    title: "NEXA",
    category: "Web3 AI Agent",
    desc: "An AI agent on X that commits every prediction on-chain before posting it, so the track record cannot be edited.",
    image: "/projects/nexa.webp",
    webLink: "https://nexaagent.tech/",
    repoLink: "https://github.com/project-nexaAI/nexa-ai",
    techs: ["TypeScript", "Next.js", "Three.js", "Solidity", "viem", "Fastify"],
    features: ["Commit-reveal proof for predictions", "Automatic scoring with Chainlink prices", "Launch radar with red flags", "Contract risk analysis"]
  },
  {
    id: "elysia",
    title: "ELYSIA",
    category: "Web3 AI Analyst",
    desc: "An AI analyst on Robinhood Chain that commits each call on-chain before it is published.",
    image: "/projects/elysia.webp",
    webLink: "https://elysiasealed.tech/",
    repoLink: "https://github.com/ElysiaSealed/Elysia",
    techs: ["TypeScript", "Next.js", "Three.js", "Solidity", "viem", "Fastify"],
    features: ["On-chain prediction ledger", "Rule-based content guard", "Human approval before publishing", "Rug radar and burn tracker"]
  },
  {
    id: "fides",
    title: "FIDES",
    category: "Web3 Ratings Platform",
    desc: "Credibility ratings from AAA to D for crypto influencers, built from public data.",
    image: "/projects/fides.webp",
    webLink: "https://fidesratings.tech/",
    repoLink: "https://github.com/FidesRating/Fides",
    techs: ["TypeScript", "Next.js", "Three.js", "NestJS", "Solidity", "PostgreSQL"],
    features: ["Ratings with outlook and watch", "Scorecard reviewed by a human committee", "Right of reply and appeal", "Source evidence for every call"]
  },
  {
    id: "siliqua",
    title: "Siliqua",
    category: "Web3 Market (Testnet)",
    desc: "On-chain GPU rent indexes and a weekly prediction market, running on Robinhood Chain Testnet.",
    image: "/projects/siliqua.webp",
    webLink: "https://siliqua.tech/",
    repoLink: "https://github.com/siliqua-labs/siliqua-protocol",
    techs: ["TypeScript", "Next.js", "Three.js", "Solidity", "Python", "viem"],
    features: ["GPU rent index published on-chain", "Compute narrative index", "Weekly YES/NO market", "24-hour average price settlement"]
  },
  {
    id: "desa-lemahbang",
    title: "Lemahbang Village Website",
    category: "Laravel Development",
    desc: "Building a Laravel-based Website for village profile and administration.",
    image: "/project1.png",
    webLink: "https://lemahbangdesa.smartsense.my.id",
    repoLink: "https://github.com/Ocevrin/Website-Desa",
    techs: ["Laravel", "Tailwind CSS", "MySQL", "REST API"],
    features: ["Village profile", "Administrative letter management", "Village news and announcements", "Automatic WhatsApp notifications for letter requests"]
  },
  {
    id: "desa-paseban",
    title: "Paseban Village Website",
    category: "WordPress Development",
    desc: "Redesign of a WordPress-based website for official village government information.",
    image: "/project3.png",
    webLink: "https://paseban.karanganyarkab.go.id",
    repoLink: "#",
    techs: ["WordPress", "Elementor", "Divi Builder"],
    features: ["Public information", "Organizational structure", "Budget transparency"]
  },
  {
    id: "booking-futsal",
    title: "Futsal Booking Website",
    category: "Fullstack Laravel",
    desc: "Building a Laravel-based Website for booking futsal fields seamlessly.",
    image: "/project5.png",
    webLink: "",
    repoLink: "https://github.com/Ocevrin/web-booking-futsal",
    techs: ["Laravel", "Bootstrap", "MySQL"],
    features: ["Real-time scheduling", "Field booking", "Payment management"]
  },
  {
    id: "outlet-management",
    title: "Outlet Management Website",
    category: "Fullstack Web App",
    desc: "Building an outlet management website (Ginastel Management App).",
    image: "/project8.png",
    webLink: "",
    repoLink: "https://github.com/Ocevrin/Ginastel-Management-App",
    techs: ["Laravel", "JavaScript", "Tailwind CSS"],
    features: ["Stock management", "Daily financial reports", "Outlet cashier"]
  },
  {
    id: "kuiskuy-app",
    title: "KuisKuy Application",
    category: "Mobile App",
    desc: "Interactive quiz mobile application built for fun learning.",
    image: "/project4.png",
    webLink: "",
    repoLink: "https://github.com/Ocevrin/quizapp",
    techs: ["Android Studio", "Java", "Firebase"],
    features: ["Scoring and leaderboard", "Multiple quiz categories", "Responsive UI design"]
  },
  {
    id: "cinequick-ui",
    title: "Design CineQuick Mobile App",
    category: "UI/UX Design",
    desc: "Design UI Mobile App for cinema ticket booking experience.",
    image: "/project6.png",
    webLink: "https://www.figma.com/design/OI6bH1Xs7YCl8bqXIPmZgA/Desain-UI-CineQuick?node-id=0-1&t=FbyoMQryADVI1cla-1",
    repoLink: "#",
    techs: ["Figma", "UI/UX Research", "Prototyping"],
    features: ["Cinema booking user flow", "Wireframing", "High-fidelity design"]
  },
  {
    id: "vapestore-ui",
    title: "Design Cashier Vapestore App",
    category: "UI/UX Design",
    desc: "Design UI App for Vapestore cashier system.",
    image: "/project7.png",
    webLink: "https://www.figma.com/design/HauK3sQa0oxxk5tvuLKmp5/Untitled?node-id=0-1&t=3mbe6ToZ9Kbvdzyl-1",
    repoLink: "#",
    techs: ["Figma", "Design System"],
    features: ["Cashier dashboard", "Product management", "Clean, modern interface"]
  }
];

const certificatesData = [
  {
    title: "Internship Certificate",
    image: "/kominfo.png", // Ganti dengan path gambar sertifikat asli Anda
    issuer: "Karanganyar Regency Communication and Informatics Office"
  },
  // Tambahkan sertifikat lain di sini jika ada
];

const techStackData = [
  { name: "Laravel", icon: "/tech/laravel.png" },
  { name: "Figma", icon: "/tech/figma.png" },        
  { name: "WordPress", icon: "/tech/wordpress.png" },
  { name: "Android Studio", icon: "/tech/android.png" },
  { name: "Next.js", icon: "/tech/nextjs.png" },
  { name: "React.js", icon: "/tech/react.png" },
  { name: "TypeScript", icon: "/tech/typescript.png" },
  { name: "Python", icon: "/tech/python.png" },       
  { name: "Bootstrap CSS", icon: "/tech/bootstrap.png" },
  { name: "Tailwind CSS", icon: "/tech/tailwind.png" },
  { name: "PHP", icon: "/tech/php.png" },
  { name: "MySQL", icon: "/tech/mysql.png" },
  
  
  
];


const educationData = [
  {
    logo: "/ums.png",
    title: "Bachelor of Informatics Engineering",
    subtitle: "Universitas Muhammadiyah Surakarta",
    period: "2022 - 2026",
    extra: "GPA 3.81",
  },
  {
    logo: "/sma.png",
    title: "Mathematics and Natural Sciences",
    subtitle: "SMAN Jumapolo",
    period: "2018 - 2021",
  },
];

const socials = [
  { label: "GitHub", Icon: FaGithub, href: "https://github.com/Ocevrin" },
  { label: "LinkedIn", Icon: FaLinkedinIn, href: "https://www.linkedin.com/in/fauzan-bayu-samudra-3061a1440" },
  { label: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/bayu_samudra.id" },
];

const tabs = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "techstack", label: "Tech Stack" },
] as const;

const roles = ["Fullstack web developer", "Laravel developer", "UI/UX designer", "WordPress developer"];

// Teks yang diketik dan dihapus bergantian
function TypingRole() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = roles[index];

  useEffect(() => {
    const complete = !deleting && length === word.length;
    const timer = setTimeout(() => {
      if (complete) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setLength(length + (deleting ? -1 : 1));
    }, complete ? 1400 : deleting ? 40 : 90);
    return () => clearTimeout(timer);
  }, [length, deleting, word]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" className="motion-reduce:hidden">
        {word.slice(0, length)}
        <span className="ml-1 animate-[caret-blink_1.05s_steps(1)_infinite]">_</span>
      </span>
      <span aria-hidden="true" className="hidden motion-reduce:inline">{roles[0]}</span>
    </>
  );
}

function SocialLinks() {
  return (
    <div className="flex gap-3">
      {socials.map(({ label, Icon, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-mist transition-colors hover:border-volt hover:text-volt"
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
  );
}

type TimelineEntry = {
  logo: string;
  title: string;
  subtitle: string;
  period: string;
  description?: string;
  extra?: string;
};

// Daftar riwayat dengan logo di setiap item
function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((it) => (
        <li key={it.title} className="flex items-start gap-5 py-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-white">
            <Image src={it.logo} alt={`${it.subtitle} logo`} width={32} height={32} className="object-contain" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold">{it.title}</h4>
            <p className="mt-0.5 text-sm text-mist">{it.subtitle}</p>
            <p className="mt-2 text-sm font-semibold text-olive">
              {it.period}
              {it.extra && <span className="ml-4">{it.extra}</span>}
            </p>
            {it.description && <p className="mt-3 text-sm leading-relaxed text-mist">{it.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

// Foto dengan efek miring mengikuti kursor
function TiltPhoto() {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 150, damping: 20 });

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <figure className="w-full max-w-sm">
      <div style={{ perspective: 1000 }} onMouseMove={onMove} onMouseLeave={reset}>
        {/* Bingkai lengkung di atas, seperti potret wisuda */}
        <motion.div style={{ rotateX, rotateY }} className="rounded-t-full border border-line p-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
            <Image
              src="/bayu.jpeg"
              fill
              sizes="(min-width: 768px) 384px, 90vw"
              alt="Fauzan Bayu"
              className="origin-[50%_80%] scale-125 object-cover object-[50%_75%]"
            />
          </div>
        </motion.div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-mist">Karanganyar, Central Java</figcaption>
    </figure>
  );
}

const cardTones = ["on-paper", "on-volt", "on-coal"];

function ProjectCard({ project, index }: { project: (typeof projectsData)[number]; index: number }) {
  const repo = project.repoLink === "#" ? "" : project.repoLink;
  const url = new URL(project.webLink || repo);
  const address = url.host === "github.com" ? url.host + url.pathname : url.host;

  return (
    <article
      className={`stack-card ${cardTones[index % cardTones.length]} grid grid-cols-1 gap-8 rounded-3xl border border-line p-5 shadow-[0_-12px_40px_rgb(0_0_0/0.4)] md:p-10 lg:min-h-[30rem] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center`}
      style={{ top: `calc(5.5rem + ${Math.min(index, 4) * 0.75}rem)` }}
    >
      <div>
        <p className="text-sm font-semibold text-mist">{project.category}</p>
        <h3 className="mt-2 text-3xl font-medium leading-tight md:text-4xl">{project.title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-mist">{project.desc}</p>

        <ul className="mt-5 list-disc space-y-1 pl-5 text-sm" aria-label="Key features">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.techs.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs font-semibold">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.webLink && (
            <a href={project.webLink} target="_blank" rel="noopener noreferrer" className="btn-ring">
              {url.host.endsWith("figma.com") ? "View design" : "Visit website"} <FaExternalLinkAlt size={11} />
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="btn-ring">
              View repository <FaGithub size={15} />
            </a>
          )}
        </div>
      </div>

      {/* Screenshot dalam bingkai browser */}
      <figure className="group order-first overflow-hidden rounded-xl bg-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] lg:order-none">
        <figcaption className="flex items-center gap-3 px-4 py-3 text-paper">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-volt" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/30" />
          </span>
          <span className="min-w-0 truncate rounded-full bg-paper/10 px-3 py-1 text-xs">{address}</span>
        </figcaption>
        <div className="relative aspect-[2/1] overflow-hidden">
          <Image
            src={project.image}
            fill
            sizes="(min-width: 1024px) 620px, 100vw"
            alt={`${project.title} screenshot`}
            className="object-cover object-top transition duration-700 group-hover:scale-105"
          />
        </div>
      </figure>
    </article>
  );
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // State untuk Portfolio Showcase Tabs ("projects" | "certificates" | "techstack")
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("projects");

  // State untuk Popup Gambar Sertifikat
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  // Jam hanya dibaca di browser agar tidak bentrok dengan hasil render server
  const localTime = useSyncExternalStore(
    () => () => {},
    () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    () => "",
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Loading & Welcome Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink px-6 text-center"
          >
            <p className="font-display text-3xl md:text-5xl">Fauzan Bayu Samudra</p>
            <p className="mt-3 text-sm text-mist">Welcome to my portfolio</p>
            <div className="mt-8 h-px w-48 overflow-hidden bg-line">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                className="h-full w-full origin-left bg-volt"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen">
        {/* Navbar */}
        <Navbar show={!isLoading} />

        {/* Hero */}
        <section id="home" className="relative overflow-x-clip">
          <DotWave />
          <div className="relative mx-auto grid min-h-svh w-full max-w-6xl grid-cols-1 content-center items-center gap-10 px-6 pb-20 pt-28 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:px-10">
          <div className="relative z-10">
            <h1 className="text-[clamp(3.25rem,8vw,6.5rem)] font-medium leading-[0.98] tracking-tight">
              Fauzan Bayu Samudra
            </h1>

            <p className="mt-6 min-h-8 font-display text-xl italic text-volt md:text-2xl">
              <TypingRole />
            </p>

            <p className="mt-4 max-w-md leading-relaxed text-mist">
              I am a web developer focused on performance, modern design, and real
              results.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#showcase" className="btn-ring">
                View portfolio <FaPlay size={9} />
              </a>
              <a
                href="/cv/Fauzan-Bayu-Samudra-CV.pdf"
                download="Fauzan-Bayu-Samudra-CV.pdf"
                className="btn-ring"
              >
                Download CV <FaPlay size={9} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-6">
              <SocialLinks />
              <p className="flex items-center gap-2 text-sm text-mist">
                <span className="h-2 w-2 rounded-full bg-volt" />
                Open for freelance and work
              </p>
            </div>
          </div>

          {/* Komponen ID Card Lanyard Interaktif */}
          <div className="order-first -mb-28 mx-auto flex w-full max-w-72 items-center justify-center self-start md:order-last md:mb-0 md:max-w-none">
            <IdCardLanyard play={!isLoading} />
          </div>
          </div>
        </section>

        {/* ABOUT & EDUCATION */}
        <section
          id="about"
          className="on-paper relative z-10 scroll-mt-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-14 px-6 py-24 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:px-10">
            {/* KIRI: teks, statistik, timeline */}
            <div className="order-last md:order-first">
              <h2 className="text-4xl font-medium md:text-5xl">About Me</h2>

              <p className="mt-8 max-w-xl leading-loose text-mist">
                I hold a Bachelor&apos;s degree in Informatics Engineering from Universitas
                Muhammadiyah Surakarta, with skills in web-based system development and IT
                support. I am a <span className="font-semibold text-ink">Full Stack Web Developer</span>{" "}
                focused on building modern applications from frontend to backend.
              </p>

              <p className="mt-4 max-w-xl leading-loose text-mist">
                I have experience building dynamic websites, APIs, and mobile apps with
                modern technology, with a strong grasp of web development using{" "}
                <span className="font-semibold text-ink">Laravel</span> and{" "}
                <span className="font-semibold text-ink">WordPress</span>, as well as software
                installation and troubleshooting.
              </p>

              {/* Statistik */}
              <dl className="mt-12 grid grid-cols-2 gap-y-8 lg:grid-cols-4">
                {[
                  { value: "3.81", label: "GPA" },
                  { value: `${projectsData.length}+`, label: "Projects" },
                  { value: `${workExperiences.length}`, label: "Experience" },
                  { value: "BSc", label: "Informatics" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col-reverse border-l border-line pl-5">
                    <dt className="mt-1 text-sm text-mist">{s.label}</dt>
                    <dd className="font-display text-4xl text-olive">{s.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Pendidikan */}
              <h3 className="mb-5 mt-16 text-2xl">Education</h3>
              <Timeline items={educationData} />

              {/* Pengalaman kerja */}
              <h3 className="mb-5 mt-14 text-2xl">Work Experience</h3>
              <Timeline
                items={workExperiences.map((exp) => ({
                  logo: exp.logo,
                  title: exp.role,
                  subtitle: exp.company === "-" ? "Independent" : exp.company,
                  period: exp.period,
                  description: exp.description,
                }))}
              />
            </div>

            {/* KANAN: foto (di HP tampil paling atas, di desktop menempel saat scroll) */}
            <div className="order-first flex justify-center md:sticky md:top-28 md:order-last">
              <TiltPhoto />
            </div>
          </div>
        </section>

        {/* PORTFOLIO SHOWCASE SECTION (Projects, Certificates, Tech Stack) */}
        <section id="showcase" className="scroll-mt-20">
          <div className="mx-auto min-h-svh max-w-6xl px-6 py-24 md:px-10">
            <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-5xl font-medium leading-none md:text-7xl">Portfolio Showcase</h2>
                <p className="mt-5 max-w-md leading-relaxed text-mist">
                  Explore my journey through projects, certifications, and technical expertise.
                </p>
              </div>

              {/* Menu Navigasi Showcase */}
              <div className="flex max-w-full gap-1 self-start overflow-x-auto rounded-full border border-line bg-coal p-1.5 lg:self-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    aria-pressed={activeTab === tab.id}
                    className={`relative cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:-outline-offset-2 md:px-6 ${
                      activeTab === tab.id ? "text-ink" : "text-mist hover:text-paper"
                    }`}
                  >
                    {activeTab === tab.id && (
                      <motion.span
                        layoutId="showcase-tab"
                        className="absolute inset-0 rounded-full bg-volt"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* KONTEN TAB: PROJECTS */}
            {activeTab === "projects" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8">
                {projectsData.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx} />
                ))}
              </motion.div>
            )}

            {/* KONTEN TAB: CERTIFICATES */}
            {activeTab === "certificates" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8">
                {certificatesData.map((cert) => (
                  <article key={cert.title} className="on-coal grid grid-cols-1 gap-8 rounded-3xl border border-line p-5 md:p-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
                    <div className="rounded-xl bg-paper p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] md:p-5">
                      <div className="relative aspect-[4/3]">
                        <Image src={cert.image} fill sizes="(min-width: 1024px) 580px, 100vw" alt={cert.title} className="object-contain" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl font-medium leading-tight md:text-4xl">{cert.title}</h3>
                      <p className="mt-4 leading-relaxed text-mist">{cert.issuer}</p>
                      <button onClick={() => setSelectedCert(cert.image)} className="btn-ring mt-8 cursor-pointer">
                        View certificate <FaPlay size={9} />
                      </button>
                    </div>
                  </article>
                ))}
              </motion.div>
            )}

            {/* KONTEN TAB: TECH STACK */}
            {activeTab === "techstack" && (
              <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {techStackData.map((tech) => (
                  <li key={tech.name} className="group flex flex-col items-start gap-8 rounded-3xl border border-line bg-coal p-6 transition duration-300 hover:-translate-y-1 hover:bg-volt hover:text-ink">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white">
                      <Image src={tech.icon} alt="" width={44} height={44} className="h-11 w-11 object-contain" />
                    </span>
                    <span className="font-display text-xl">{tech.name}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </div>
        </section>

        {/* MODAL POPUP UNTUK SERTIFIKAT */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-3xl rounded-lg border border-line bg-coal p-4">
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-ink p-2 text-mist transition-colors hover:text-paper"
              >
                <FaTimes size={18} />
              </button>
              <div className="relative mt-12 h-[60svh] w-full">
                <Image src={selectedCert} fill alt="Certificate" className="object-contain" />
              </div>
            </div>
          </div>
        )}

        {/* CONTACT SECTION */}
        <section id="contact" className="on-paper scroll-mt-24 px-6 py-32 text-center">
          <p className="text-mist">Have a project in mind?</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-5xl font-medium leading-tight md:text-7xl">
            Let&apos;s build something great.
          </h2>
          <a href="mailto:fauzanbayu123@gmail.com" className="btn-ring mt-10">
            Get in touch <FaPlay size={9} />
          </a>
          <p className="mt-10 min-h-5 text-sm text-mist">{localTime && `Local time ${localTime}`}</p>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-line text-mist">
          <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">
            <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
              <div>
                <p className="font-display text-2xl text-paper">Fauzan Bayu Samudra</p>
                <p className="mt-4 max-w-sm text-sm leading-relaxed">
                  Informatics fresh graduate focused on web development, UI/UX, and
                  modern, responsive applications.
                </p>
                <div className="mt-6">
                  <SocialLinks />
                </div>
              </div>

              <nav aria-label="Footer">
                <h3 className="mb-5 text-lg text-paper">Navigation</h3>
                <ul className="space-y-3 text-sm">
                  <li><Link href="#home" className="transition-colors hover:text-volt">Home</Link></li>
                  <li><Link href="#about" className="transition-colors hover:text-volt">About</Link></li>
                  <li><Link href="#showcase" className="transition-colors hover:text-volt">Portfolio</Link></li>
                  <li><Link href="#contact" className="transition-colors hover:text-volt">Contact</Link></li>
                </ul>
              </nav>

              <div>
                <h3 className="mb-5 text-lg text-paper">Skills</h3>
                <ul className="space-y-3 text-sm">
                  <li>Laravel Development</li>
                  <li>Next.js Development</li>
                  <li>UI / UX Design</li>
                  <li>WordPress Development</li>
                </ul>
              </div>
            </div>

            <p className="mt-14 border-t border-line pt-8 text-center text-xs">
              © 2026 Fauzan Bayu Samudra. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
