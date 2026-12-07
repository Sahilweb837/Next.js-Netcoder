"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowForwardIcon,
  CampaignIcon,
  CastEducationIcon,
  CheckCircleIcon,
  CheckIcon,
  CodeBlocksIcon,
  DownloadIcon,
  GroupsIcon,
  LocationPinIcon,
  MailIcon,
  PlayArrowIcon,
  PsychologyIcon,
  QueryStatsIcon,
  QuizIcon,
  SchoolIcon,
  ShieldLockIcon,
  TerminalIcon,
  WorkspacePremiumIcon,
} from "./AcademyIcons";
import { PARTNER_BRANDS } from "./CompanyLogos";
import styles from "@/app/home.module.css";

export interface AcademyCoursePreview {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  level: string;
  durationLabel: string;
  totalClasses: number;
  moduleCount: number;
  priceLabel: string;
  priceType: "Free" | "Paid";
  banner: string;
}

type ProgramKey = "fullstack" | "data" | "marketing" | "ai" | "cyber";

const COURSE_CATEGORIES = [
  "All",
  "Web Development",
  "Design",
  "Programming",
  "Digital Marketing",
  "Multimedia",
];

const PROGRAMS: Record<
  ProgramKey,
  {
    tabLabel: string;
    lmsCourseId: string;
    title: string;
    desc: string;
    projects: string;
    duration: string;
    salary: string;
    stack: Array<[string, string]>;
  }
> = {
  fullstack: {
    tabLabel: "Full Stack with AI",
    lmsCourseId: "web-development",
    title: "Full Stack Development with AI Engineering",
    desc: "Master React, Next.js, Node.js, PostgreSQL, and LLM application engineering. Ship 18+ production projects with weekly code reviews from senior engineers and complete interview preparation.",
    projects: "18+ Projects",
    duration: "24 Weeks",
    salary: "₹ 9.4 LPA",
    stack: [
      ["01 / Frontend", "React & Next.js"],
      ["02 / Backend", "Node, Express & SQL"],
      ["03 / AI Layer", "RAG & Agent Flows"],
      ["04 / Cloud", "Docker & CI/CD"],
    ],
  },
  data: {
    tabLabel: "Data Science & Analytics",
    lmsCourseId: "data-science",
    title: "Data Science & Business Analytics Mentorship",
    desc: "Build end-to-end analytics pipelines with Python, SQL, Power BI, and machine learning. Work on 15+ real industry datasets with live mentor feedback.",
    projects: "15+ Projects",
    duration: "22 Weeks",
    salary: "₹ 8.8 LPA",
    stack: [
      ["01 / Data Core", "Python & Pandas"],
      ["02 / Warehousing", "PostgreSQL & Modeling"],
      ["03 / BI & Charts", "Power BI & Dashboards"],
      ["04 / Predictive", "Scikit-Learn & ML"],
    ],
  },
  marketing: {
    tabLabel: "Digital Marketing",
    lmsCourseId: "digital-marketing",
    title: "AI-Powered Digital Marketing Course",
    desc: "Learn live from top growth mentors, work on 21+ real campaigns across SEO, Meta Ads, and Google Ads, and build a job-ready performance portfolio.",
    projects: "21+ Projects",
    duration: "20 Weeks",
    salary: "₹ 8.9 LPA",
    stack: [
      ["01 / Discovery", "Technical & Local SEO"],
      ["02 / Paid Media", "Meta & Google Ads"],
      ["03 / Content AI", "Copywriting & Funnels"],
      ["04 / Analytics", "GA4 & ROAS Tracking"],
    ],
  },
  ai: {
    tabLabel: "AI Programs",
    lmsCourseId: "python-programming",
    title: "Applied AI & Agentic Systems Program",
    desc: "Design production RAG pipelines, multi-agent workflows, and Python backends with hands-on mentorship from practicing AI engineers.",
    projects: "14+ Projects",
    duration: "16 Weeks",
    salary: "₹ 11.2 LPA",
    stack: [
      ["01 / Python Core", "Async & FastAPI"],
      ["02 / Embeddings", "Vector Search & RAG"],
      ["03 / Evaluation", "LLM Guardrails & Evals"],
      ["04 / Deployment", "Inference & Observability"],
    ],
  },
  cyber: {
    tabLabel: "Cyber Security",
    lmsCourseId: "cyber-security",
    title: "Ethical Hacking & Cyber Security Mentorship",
    desc: "Master network defense, VAPT, cloud security, and SOC operations through live lab simulations and practical red-team exercises.",
    projects: "16+ Labs",
    duration: "20 Weeks",
    salary: "₹ 8.5 LPA",
    stack: [
      ["01 / Networks", "Linux, TCP/IP & Firewalls"],
      ["02 / Offensive", "OWASP & Web Pentesting"],
      ["03 / Blue Team", "SIEM & SOC Triage"],
      ["04 / Cloud Sec", "IAM & Container Hardening"],
    ],
  },
};

const FIT_DATA: Record<
  ProgramKey,
  {
    tabLabel: string;
    title: string;
    desc: string;
    openings: string;
    growth: string;
    roles: Array<[string, string]>;
  }
> = {
  marketing: {
    tabLabel: "Digital Marketing",
    title: "Digital Marketing",
    desc: "Craft and execute performance campaigns, SEO systems, and full-funnel growth strategies to scale modern brands.",
    openings: "1,30,000",
    growth: "16%",
    roles: [
      ["Digital Marketing Manager", "₹15L - ₹40L"],
      ["Social Media Manager", "₹8L - ₹20L"],
      ["Content Marketer", "₹4L - ₹8L"],
      ["Growth Manager", "₹12L - ₹40L"],
    ],
  },
  data: {
    tabLabel: "Data Science & Analytics",
    title: "Data Science & Analytics",
    desc: "Turn raw business data into predictive models, executive dashboards, and measurable revenue decisions.",
    openings: "1,65,000",
    growth: "24%",
    roles: [
      ["Data Analyst", "₹6L - ₹14L"],
      ["Business Intelligence Lead", "₹12L - ₹26L"],
      ["Data Scientist", "₹14L - ₹35L"],
      ["Analytics Engineer", "₹10L - ₹24L"],
    ],
  },
  ai: {
    tabLabel: "AI Engineering",
    title: "AI Engineering",
    desc: "Build LLM-powered applications, retrieval pipelines, and intelligent automation systems for modern product teams.",
    openings: "95,000",
    growth: "32%",
    roles: [
      ["AI Application Engineer", "₹12L - ₹32L"],
      ["ML Engineer", "₹14L - ₹38L"],
      ["Prompt & Eval Specialist", "₹8L - ₹18L"],
      ["GenAI Architect", "₹22L - ₹48L"],
    ],
  },
  fullstack: {
    tabLabel: "Full Stack Dev",
    title: "Full Stack Development",
    desc: "Architect scalable web applications across frontend interfaces, APIs, databases, and cloud deployments.",
    openings: "2,10,000",
    growth: "21%",
    roles: [
      ["Full Stack Developer", "₹8L - ₹22L"],
      ["Frontend Engineer", "₹7L - ₹20L"],
      ["Backend Engineer", "₹10L - ₹28L"],
      ["Software Architect", "₹24L - ₹45L"],
    ],
  },
  cyber: {
    tabLabel: "Cyber Security",
    title: "Cyber Security",
    desc: "Protect enterprise networks, cloud infrastructure, and web applications through proactive testing and defense.",
    openings: "85,000",
    growth: "28%",
    roles: [
      ["SOC Analyst", "₹6L - ₹15L"],
      ["Ethical Hacker / VAPT", "₹8L - ₹22L"],
      ["Security Engineer", "₹12L - ₹30L"],
      ["Cloud Security Lead", "₹18L - ₹40L"],
    ],
  },
};

const CAREER_DOMAINS: Array<{
  title: string;
  desc: string;
  programKey: ProgramKey;
  Icon: typeof CampaignIcon;
}> = [
  {
    title: "Digital Marketing",
    desc: "SEO, Meta & Google Ads, analytics & growth.",
    programKey: "marketing",
    Icon: CampaignIcon,
  },
  {
    title: "Data Science & Analytics",
    desc: "Python, SQL, Power BI, and predictive ML.",
    programKey: "data",
    Icon: QueryStatsIcon,
  },
  {
    title: "AI & Automation",
    desc: "LLM engineering, agents, and applied GenAI.",
    programKey: "ai",
    Icon: PsychologyIcon,
  },
  {
    title: "Full Stack Engineering",
    desc: "MERN, Next.js, system design, and cloud.",
    programKey: "fullstack",
    Icon: CodeBlocksIcon,
  },
  {
    title: "Cyber Security",
    desc: "Ethical hacking, VAPT, and SOC defense.",
    programKey: "cyber",
    Icon: ShieldLockIcon,
  },
];

const REVIEWS = [
  {
    track: "Full Stack AI",
    quote:
      "Netcoder offers an exceptional learning experience with a relevant curriculum tailored for the current tech landscape. One-on-one code reviews helped me ship my portfolio.",
    name: "Sahil Sandhu",
    role: "Software Engineer",
    image: "/images/academy/founder-nitin.jpg",
  },
  {
    track: "Data Science",
    quote:
      "I trained in web development and data science here. The mentors have over 10 years of industry experience and explain every concept from first principles.",
    name: "Samar Verma",
    role: "Data Analyst",
    image: "/images/academy/mentor-sandeep.jpg",
  },
  {
    track: "Digital Marketing",
    quote:
      "Hands-on experience with SEO, Google Ads, and performance analytics made all the difference. I went from zero ad experience to managing live client campaigns.",
    name: "Shivani Sharma",
    role: "Performance Marketer",
    image: "/images/academy/mentor-pallavi.jpg",
  },
  {
    track: "UI/UX & Design",
    quote:
      "Personal attention in every session and practical design critiques helped me build a strong case study portfolio and land my first product design internship.",
    name: "Ritu Meena",
    role: "Product Designer",
    image: "/images/academy/alumni-ananya.jpg",
  },
];

const RECOMMENDED_CERTS = [
  {
    badge: "AI-Powered",
    rating: "4.9 ★ (12,480)",
    title: "AI-Powered Digital Marketing Course",
    courseId: "digital-marketing",
    bullets: [
      "100% Placement Assistance",
      "AI-Powered Curriculum & Ad Automation",
      "21+ Real-World Case Studies",
    ],
  },
  {
    badge: "AI-Powered",
    rating: "4.9 ★ (8,920)",
    title: "Full Stack MERN & GenAI Engineering",
    courseId: "web-development",
    bullets: [
      "100% Placement Assistance",
      "Next.js, Node, PostgreSQL & LLM APIs",
      "18+ Deployed Production Projects",
    ],
  },
  {
    badge: "AI-Powered",
    rating: "4.9 ★ (6,340)",
    title: "Data Analytics & Business Intelligence",
    courseId: "data-science",
    bullets: [
      "100% Placement Assistance",
      "SQL, Python, Power BI & Excel Modeling",
      "15+ Industry Datasets & Dashboards",
    ],
  },
];

const MASTERCLASSES = [
  {
    time: "Sat · 7:00 PM",
    title: "Build & Deploy an AI Agent",
    mentor: "With Nitin Kapoor · Founder & Lead Architect",
  },
  {
    time: "Sun · 11:00 AM",
    title: "SQL & Power BI Portfolio Lab",
    mentor: "With Pallavi Chandra · Senior Data Mentor",
  },
  {
    time: "Wed · 8:00 PM",
    title: "Performance Marketing ROAS",
    mentor: "With Sandeep Bhati · Growth Lead",
  },
];

const ALUMNI_STORIES = [
  {
    name: "Ananya Thakur",
    before: "B.Tech Graduate",
    after: "Frontend Dev · Razorpay",
    quote: "Transitioned from college projects to shipping production React apps in 24 weeks.",
    image: "/images/academy/alumni-ananya.jpg",
  },
  {
    name: "Rohan Katoch",
    before: "Operations Associate",
    after: "Data Analyst · Swiggy",
    quote: "Built 12 SQL and Power BI dashboards with mentor critiques before placement.",
    image: "/images/academy/mentor-sandeep.jpg",
  },
  {
    name: "Meera Rana",
    before: "Content Freelancer",
    after: "Growth Lead · Nykaa",
    quote: "Managed real Meta and Google ad budgets during Netcoder’s live growth sprint.",
    image: "/images/academy/alumni-meera.jpg",
  },
  {
    name: "Karan Dogra",
    before: "IT Support Trainee",
    after: "SOC Analyst · Infosys",
    quote: "Hands-on OWASP and SIEM security labs turned theory into daily job confidence.",
    image: "/images/academy/alumni-karan.jpg",
  },
];

const MENTORS = [
  {
    avatar: "/images/academy/founder-nitin.jpg",
    name: "Nitin Kapoor",
    role: "Founder & Principal Architect",
    exp: "Full Stack & AI Architecture · 11+ yrs",
  },
  {
    avatar: "/images/academy/mentor-pallavi.jpg",
    name: "Pallavi Chandra",
    role: "Lead Data Mentor",
    exp: "Data Science & ML Lead · 9+ yrs",
  },
  {
    avatar: "/images/academy/mentor-sandeep.jpg",
    name: "Sandeep Bhati",
    role: "Growth Strategy Lead",
    exp: "Performance Marketing · 8+ yrs",
  },
  {
    avatar: "/images/academy/mentor-ayushi.jpg",
    name: "Ayushi Jain",
    role: "Security Lead",
    exp: "Cyber Security & SOC · 8+ yrs",
  },
];

export default function AcademyHome({ courses }: { courses: AcademyCoursePreview[] }) {
  const [activeProgram, setActiveProgram] = useState<ProgramKey>("fullstack");
  const [activeFit, setActiveFit] = useState<ProgramKey>("marketing");

  const [courseCategory, setCourseCategory] = useState("All");
  const [courseLevel, setCourseLevel] = useState("");
  const [courseSearch, setCourseSearch] = useState("");
  const [showAllCourses, setShowAllCourses] = useState(false);

  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoMode, setDemoMode] = useState("Online Live Cohort");
  const [demoCourse, setDemoCourse] = useState("Full Stack Web Development & AI");
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalHeading, setModalHeading] = useState("Request a Callback");
  const [modalProgram, setModalProgram] = useState("Full Stack with AI Engineering");
  const [modalName, setModalName] = useState("");
  const [modalPhone, setModalPhone] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);

  const alumniTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  function openCallbackModal(heading = "Request a Callback", prefillProgram?: string) {
    setModalHeading(heading);
    if (prefillProgram) setModalProgram(prefillProgram);
    setModalSubmitted(false);
    setModalOpen(true);
  }

  function handleDemoSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!demoName.trim() || !demoPhone.trim()) return;
    setDemoSubmitted(true);
  }

  function handleModalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!modalName.trim() || !modalPhone.trim()) return;
    setModalSubmitted(true);
  }

  function selectDomain(key: ProgramKey) {
    setActiveProgram(key);
    const el = document.getElementById("programs");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  function scrollAlumni(direction: -1 | 1) {
    const el = alumniTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: "smooth" });
  }

  const normalizedQuery = courseSearch.trim().toLowerCase();
  const filteredCourses = courses.filter((course) => {
    if (courseCategory !== "All" && course.category !== courseCategory) return false;
    if (courseLevel && course.level !== courseLevel) return false;
    if (!normalizedQuery) return true;
    return [course.title, course.subtitle, course.category, course.level].some((v) =>
      v.toLowerCase().includes(normalizedQuery),
    );
  });
  const visibleCourses = showAllCourses ? filteredCourses : filteredCourses.slice(0, 6);

  const program = PROGRAMS[activeProgram];
  const fit = FIT_DATA[activeFit];

  return (
    <div className={styles.page}>
      {/* 1. Top Announcement Bar (Simple Light Orange & White) */}
      <div className={styles.announcementBar} role="region" aria-label="New cohort notice">
        <div className={styles.announcementInner}>
          <span className={styles.announcementBadge}>New Cohort</span>
          <p className={styles.announcementText}>
            Step into High-Growth AI &amp; Full Stack Roles &mdash; Join Our 24-Week Live Mentorship Program | Limited Seats
          </p>
          <a href="#programs" className={styles.announcementLink}>
            <span>Explore Batch</span>
            <ArrowForwardIcon className={styles.iconSm} />
          </a>
        </div>
      </div>

      <main id="main">
        {/* 2. WSCubeTech-Style Hero Section + Side Counselling Form */}
        <section className={styles.heroSection} aria-labelledby="hero-title">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroLeft}>
                <div className={styles.ratingPill}>
                  <span className={styles.liveDot} aria-hidden="true" />
                  <span>RATED 4.9 ★ · DHARAMSHALA &amp; ONLINE CAREER ACADEMY</span>
                </div>

                <h1 id="hero-title" className={styles.heroHeading}>
                  Turn Your Potential Into a <span className={styles.accentText}>Career-Ready</span> Tech Builder.
                </h1>

                <p className={styles.heroSubtitle}>
                  Learn from practicing industry mentors at Netcoder Technology through hands-on classes, live client
                  projects, internships, portfolio building, and dedicated placement preparation.
                </p>

                <div className={styles.heroStatsGrid}>
                  <div className={styles.heroStatTile}>
                    <GroupsIcon className={styles.statIcon} />
                    <div>
                      <p className={styles.statNum}>45,000+</p>
                      <p className={styles.statLabel}>Learners Trained</p>
                    </div>
                  </div>
                  <div className={styles.heroStatTile}>
                    <TerminalIcon className={styles.statIcon} />
                    <div>
                      <p className={styles.statNum}>650+</p>
                      <p className={styles.statLabel}>Live Projects &amp; Cohorts</p>
                    </div>
                  </div>
                  <div className={styles.heroStatTile}>
                    <WorkspacePremiumIcon className={styles.statIcon} />
                    <div>
                      <p className={styles.statNum}>1:1</p>
                      <p className={styles.statLabel}>Mentor &amp; Internship Prep</p>
                    </div>
                  </div>
                </div>

                <div className={styles.domainChipsRow} aria-label="Quick track selection">
                  {(
                    [
                      ["Full Stack & AI", "fullstack"],
                      ["Data Science", "data"],
                      ["Digital Marketing", "marketing"],
                      ["AI Engineering", "ai"],
                      ["Cyber Security", "cyber"],
                    ] as Array<[string, ProgramKey]>
                  ).map(([label, key]) => (
                    <button
                      key={key}
                      type="button"
                      className={`${styles.domainChip} ${activeProgram === key ? styles.domainChipActive : ""}`}
                      onClick={() => selectDomain(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className={styles.heroActions}>
                  <a href="#programs" className={styles.btnPrimary}>
                    <span>Explore Programs</span>
                    <ArrowForwardIcon className={styles.iconSm} />
                  </a>
                  <a href="#campus" className={styles.btnSecondary}>
                    <SchoolIcon className={styles.iconPrimary} />
                    <span>Dharamshala Campus</span>
                  </a>
                  <Link href="/courses" className={styles.textLinkInline}>
                    All Courses &amp; Free Labs &rarr;
                  </Link>
                </div>
              </div>

              <aside className={styles.heroRight} aria-labelledby="demo-form-title">
                <div className={styles.demoCard}>
                  <div className={styles.demoCardTop}>
                    <span className={styles.pillOrange}>FREE DEMO CLASS</span>
                    <span className={styles.seatsBadge}>
                      <span className={styles.greenDot} aria-hidden="true" />
                      Seats Open
                    </span>
                  </div>

                  <div>
                    <h2 id="demo-form-title" className={styles.demoTitle}>
                      Book Free Career Counselling
                    </h2>
                    <p className={styles.demoSubtitle}>
                      Get syllabus details, scholarship options, and a free live demo session with our Netcoder mentors.
                    </p>
                  </div>

                  {demoSubmitted ? (
                    <div className={styles.formSuccessBox} role="status">
                      <div className={styles.successHeader}>
                        <CheckCircleIcon className={styles.iconMd} />
                        <h3>Demo Request Confirmed!</h3>
                      </div>
                      <p>
                        Thanks {demoName}! Our Netcoder academic counselor will contact you shortly on {demoPhone} with
                        your {demoMode} demo slot.
                      </p>
                      <div className={styles.successActions}>
                        <Link href="/login" className={styles.btnPrimarySm}>
                          Open Student LMS &rarr;
                        </Link>
                        <button
                          type="button"
                          className={styles.linkResetBtn}
                          onClick={() => setDemoSubmitted(false)}
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleDemoSubmit} className={styles.demoForm}>
                      <div className={styles.formField}>
                        <label htmlFor="hero-name">Full Name</label>
                        <input
                          id="hero-name"
                          type="text"
                          required
                          placeholder="Enter your name"
                          value={demoName}
                          onChange={(e) => setDemoName(e.target.value)}
                        />
                      </div>

                      <div className={styles.formRowTwo}>
                        <div className={styles.formField}>
                          <label htmlFor="hero-phone">Phone (+91)</label>
                          <input
                            id="hero-phone"
                            type="tel"
                            required
                            placeholder="98765 43210"
                            value={demoPhone}
                            onChange={(e) => setDemoPhone(e.target.value)}
                          />
                        </div>
                        <div className={styles.formField}>
                          <label htmlFor="hero-mode">Preferred Mode</label>
                          <select
                            id="hero-mode"
                            value={demoMode}
                            onChange={(e) => setDemoMode(e.target.value)}
                          >
                            <option>Online Live Cohort</option>
                            <option>On-Campus (Dharamshala)</option>
                            <option>Industrial Training (6 Weeks / 6 Months)</option>
                          </select>
                        </div>
                      </div>

                      <div className={styles.formField}>
                        <label htmlFor="hero-course">Select Program</label>
                        <select
                          id="hero-course"
                          value={demoCourse}
                          onChange={(e) => setDemoCourse(e.target.value)}
                        >
                          <option>Full Stack Web Development &amp; AI</option>
                          <option>Data Science &amp; Business Analytics</option>
                          <option>AI-Powered Digital Marketing</option>
                          <option>Cyber Security &amp; Ethical Hacking</option>
                          <option>Graphic, Web &amp; UI/UX Design</option>
                        </select>
                      </div>

                      <button type="submit" className={styles.btnPrimaryFull}>
                        <span>Book Free Demo Class</span>
                        <ArrowForwardIcon className={styles.iconSm} />
                      </button>

                      <p className={styles.formFootnote}>Includes free portfolio review &amp; career roadmap call.</p>
                    </form>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. Continuous Horizontal Marquee — Prime Hiring Destinations */}
        <section className={styles.marqueeSection} aria-labelledby="hiring-heading">
          <div className={styles.container}>
            <div className={styles.marqueeHeader}>
              <h2 id="hiring-heading" className={styles.marqueeTitle}>
                Where Netcoder Builders Get Hired
              </h2>
              <span className={styles.monoMuted}>500+ Hiring Partners Across India</span>
            </div>
          </div>

          <div className={styles.marqueeViewport} aria-label="Hiring partner companies marquee">
            <div className={styles.marqueeTrack}>
              {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
                <div key={`${brand.name}-${idx}`} className={styles.partnerTile}>
                  <span className={styles.partnerLogoWrap}>{brand.mark}</span>
                  <div className={styles.partnerTextWrap}>
                    <strong>{brand.name}</strong>
                    <small>{brand.tagline}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Explore Top Career Domains */}
        <section className={styles.sectionSubtle} aria-labelledby="domains-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="domains-heading" className={styles.sectionTitle}>
                Explore Top Career Domains
              </h2>
              <p className={styles.sectionSubtitle}>
                Discover structured career tracks designed around real hiring demand across India&apos;s tech &amp; digital ecosystem.
              </p>
            </div>

            <div className={styles.domainsGrid}>
              {CAREER_DOMAINS.map(({ title, desc, programKey, Icon }) => (
                <button
                  key={title}
                  type="button"
                  className={styles.domainCard}
                  onClick={() => selectDomain(programKey)}
                >
                  <div className={styles.domainCardTop}>
                    <span className={styles.iconSquare}>
                      <Icon className={styles.iconMd} />
                    </span>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                  <span className={styles.domainAction}>
                    <span>See Programs</span>
                    <ArrowForwardIcon className={styles.iconXs} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Mentorship Programs Interactive Tabbed Spotlight */}
        <section id="programs" className={styles.sectionLight} aria-labelledby="programs-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderSpread}>
              <div>
                <h2 id="programs-heading" className={styles.sectionTitle}>
                  Mentorship Programs
                </h2>
                <p className={styles.sectionSubtitle}>
                  Choose your track, build production-grade projects, and unlock dedicated placement support.
                </p>
              </div>
              <span className={styles.monoBadge}>2026 Industry Curriculum</span>
            </div>

            <div className={styles.tabsBar} role="tablist" aria-label="Mentorship Program Categories">
              {(Object.keys(PROGRAMS) as ProgramKey[]).map((key) => {
                const active = activeProgram === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`${styles.tabBtn} ${active ? styles.tabBtnActive : ""}`}
                    onClick={() => setActiveProgram(key)}
                  >
                    {PROGRAMS[key].tabLabel}
                  </button>
                );
              })}
            </div>

            <article className={styles.spotlightCard}>
              <div className={styles.spotlightLeft}>
                <div className={styles.badgeRow}>
                  <span className={styles.pillOrange}>AI-Powered</span>
                  <span className={styles.pillGreen}>100% Placement Assistance</span>
                </div>

                <h3 className={styles.spotlightTitle}>{program.title}</h3>
                <p className={styles.spotlightDesc}>{program.desc}</p>

                <div className={styles.checklistRow}>
                  <div className={styles.checkItem}>
                    <CheckCircleIcon className={styles.iconPrimary} />
                    <span>Live Mentor Sessions</span>
                  </div>
                  <div className={styles.checkItem}>
                    <CheckCircleIcon className={styles.iconPrimary} />
                    <span>Real-World Case Studies</span>
                  </div>
                  <div className={styles.checkItem}>
                    <CheckCircleIcon className={styles.iconPrimary} />
                    <span>Mock Tech Interviews</span>
                  </div>
                </div>

                <div className={styles.spotlightMetrics}>
                  <div>
                    <p className={styles.metricLabel}>Covered Projects</p>
                    <p className={styles.metricVal}>{program.projects}</p>
                  </div>
                  <div>
                    <p className={styles.metricLabel}>Duration</p>
                    <p className={styles.metricVal}>{program.duration}</p>
                  </div>
                  <div>
                    <p className={styles.metricLabel}>Average Salary</p>
                    <p className={`${styles.metricVal} ${styles.metricGreen}`}>{program.salary}</p>
                  </div>
                </div>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => openCallbackModal("Download Program Curriculum", program.title)}
                  >
                    <DownloadIcon className={styles.iconSm} />
                    <span>Download Curriculum</span>
                  </button>
                  <Link href={`/login?next=/dashboard/courses/${program.lmsCourseId}`} className={styles.btnSecondary}>
                    <span>Open in Student LMS</span>
                  </Link>
                </div>
              </div>

              <div className={styles.blueprintCard}>
                <div className={styles.blueprintTop}>
                  <span className={styles.blueprintTag}>STACK_BLUEPRINT.JSON</span>
                  <span className={styles.blueprintLive}>LIVE COHORT</span>
                </div>
                <div className={styles.blueprintGrid}>
                  {program.stack.map(([step, tech]) => (
                    <div key={step} className={styles.blueprintCell}>
                      <p className={styles.blueprintStep}>{step}</p>
                      <p className={styles.blueprintTech}>{tech}</p>
                    </div>
                  ))}
                </div>
                <div className={styles.blueprintFooter}>
                  <span>Next Batch Starts</span>
                  <strong>Monday · 8:00 PM IST</strong>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 6. Explore Netcoder LMS Courses with Proper Category & Level Toggle */}
        <section id="home-courses" className={styles.sectionSubtle} aria-labelledby="featured-courses-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderSpread}>
              <div>
                <h2 id="featured-courses-heading" className={styles.sectionTitle}>
                  Explore Netcoder LMS Courses
                </h2>
                <p className={styles.sectionSubtitle}>
                  Toggle course categories below, inspect classes and syllabus structure, and add courses directly to your Student LMS.
                </p>
              </div>
              <Link href="/courses" className={styles.btnSecondary}>
                <span>Full Catalog &amp; Labs</span>
                <ArrowForwardIcon className={styles.iconSm} />
              </Link>
            </div>

            <div className={styles.courseFilterToolbar}>
              <div className={styles.pillTabsRowInline} role="tablist" aria-label="Course category toggle">
                {COURSE_CATEGORIES.map((category) => {
                  const active = courseCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`${styles.pillTabBtn} ${active ? styles.pillTabActive : ""}`}
                      onClick={() => {
                        setCourseCategory(category);
                        setShowAllCourses(false);
                      }}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className={styles.courseControlsRight}>
                <select
                  aria-label="Filter courses by difficulty level"
                  value={courseLevel}
                  onChange={(e) => {
                    setCourseLevel(e.target.value);
                    setShowAllCourses(false);
                  }}
                  className={styles.compactSelect}
                >
                  <option value="">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <input
                  type="search"
                  aria-label="Search homepage courses"
                  placeholder="Search courses..."
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  className={styles.compactSearch}
                />
              </div>
            </div>

            <p className={styles.courseCountText} role="status">
              Showing {visibleCourses.length} of {filteredCourses.length} courses
            </p>

            {visibleCourses.length === 0 ? (
              <div className={styles.emptyBox}>
                <p>No courses matched your current toggle filter.</p>
                <button
                  type="button"
                  className={styles.btnPrimary}
                  onClick={() => {
                    setCourseCategory("All");
                    setCourseLevel("");
                    setCourseSearch("");
                  }}
                >
                  Show All Courses
                </button>
              </div>
            ) : (
              <div className={styles.coursesGrid}>
                {visibleCourses.map((course, idx) => (
                  <article key={course.id} className={styles.courseCard}>
                    <div className={styles.courseBanner}>
                      <Image
                        src={course.banner}
                        alt={course.title}
                        fill
                        priority={idx < 3}
                        sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <span className={styles.feeBadge}>
                        {course.priceType === "Free" ? "Free" : course.priceLabel}
                      </span>
                    </div>
                    <div className={styles.courseBody}>
                      <div className={styles.courseMetaRow}>
                        <span className={styles.pillOrangeSm}>{course.category}</span>
                        <span className={styles.courseLevelText}>{course.level}</span>
                      </div>
                      <h3>{course.title}</h3>
                      <p>{course.subtitle}</p>
                      <div className={styles.courseSpecs}>
                        <span>{course.totalClasses} Classes</span>
                        <span>&middot;</span>
                        <span>{course.moduleCount} Modules</span>
                        <span>&middot;</span>
                        <span>{course.durationLabel}</span>
                      </div>
                      <div className={styles.courseCardActions}>
                        <Link
                          href={`/login?next=/dashboard/courses/${course.id}`}
                          className={styles.btnPrimarySm}
                        >
                          Select in LMS &rarr;
                        </Link>
                        <Link href={`/courses#program-${course.id}`} className={styles.btnSecondarySm}>
                          Course Info
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {filteredCourses.length > 6 && (
              <div className={styles.courseToggleFooter}>
                <button
                  type="button"
                  className={styles.btnSecondary}
                  onClick={() => setShowAllCourses((prev) => !prev)}
                >
                  {showAllCourses
                    ? "Show Top 6 Courses"
                    : `Show All ${filteredCourses.length} Courses`}
                </button>
                <Link href="/courses" className={styles.btnPrimary}>
                  Open Full Catalog &amp; Syllabus &rarr;
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* 7. Impact That Speaks for Itself & Placement Report 2025-26 */}
        <section className={styles.sectionLight} aria-labelledby="impact-heading">
          <div className={styles.container}>
            <div className={styles.impactGrid}>
              <div className={styles.impactLeft}>
                <div className={styles.sectionHeader}>
                  <h2 id="impact-heading" className={styles.sectionTitle}>
                    Impact That Speaks for Itself
                  </h2>
                  <p className={styles.sectionSubtitle}>
                    Join a fast-growing community of builders, analysts, and designers turning practical skills into real careers.
                  </p>
                </div>

                <div className={styles.impactCardsGrid}>
                  <div className={styles.impactCard}>
                    <p className={`${styles.impactNumber} ${styles.accentText}`}>45K+</p>
                    <p className={styles.impactName}>Students Trained</p>
                    <p className={styles.impactNote}>Empowering careers across India since 2016</p>
                  </div>
                  <div className={styles.impactCard}>
                    <p className={styles.impactNumber}>1.8K+</p>
                    <p className={styles.impactName}>Internships Completed</p>
                    <p className={styles.impactNote}>Live client &amp; product engineering sprints</p>
                  </div>
                  <div className={styles.impactCard}>
                    <p className={styles.impactNumber}>35+</p>
                    <p className={styles.impactName}>Training Domains</p>
                    <p className={styles.impactNote}>From MERN &amp; AI to UI/UX &amp; Cyber Security</p>
                  </div>
                  <div className={styles.impactCard}>
                    <p className={`${styles.impactNumber} ${styles.metricGreen}`}>850K+</p>
                    <p className={styles.impactName}>Learners on YouTube</p>
                    <p className={styles.impactNote}>@netcodertech &middot; 2,400+ Free Tutorials</p>
                  </div>
                </div>
              </div>

              <aside className={styles.placementCard}>
                <div>
                  <span className={styles.monoEyebrow}>Verified Outcomes</span>
                  <h3 className={styles.placementTitle}>Placement Report 2025&ndash;26</h3>
                  <p className={styles.placementDesc}>
                    Explore verified salary hikes, hiring partner breakdowns, and role transitions across all Netcoder cohorts.
                  </p>
                </div>

                <div className={styles.placementMetricsStack}>
                  <div className={styles.placementRow}>
                    <span>Median Salary Hike</span>
                    <strong className={styles.metricGreen}>90%</strong>
                  </div>
                  <div className={styles.placementRow}>
                    <span>Students Placed</span>
                    <strong>280+</strong>
                  </div>
                  <div className={styles.placementRow}>
                    <span>Highest Package</span>
                    <strong className={styles.accentText}>₹18 LPA</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.btnPrimaryFull}
                  onClick={() => openCallbackModal("Download Placement Report 2025-26")}
                >
                  <DownloadIcon className={styles.iconSm} />
                  <span>Download Placement Report</span>
                </button>
              </aside>
            </div>
          </div>
        </section>

        {/* 8. Horizontal Scrollable Alumni Success Stories (WSCubeTech Style Before -> After Transitions) */}
        <section className={styles.sectionSubtle} aria-labelledby="alumni-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderSpread}>
              <div>
                <span className={styles.monoEyebrow}>Testimonials &amp; Career Transformations</span>
                <h2 id="alumni-heading" className={styles.sectionTitle}>
                  Hear it From Our Learners
                </h2>
                <p className={styles.sectionSubtitle}>
                  Swipe or scroll through real Netcoder alumni career transitions from Dharamshala classrooms and live online cohorts.
                </p>
              </div>
              <div className={styles.scrollNavBtns}>
                <button
                  type="button"
                  className={styles.scrollArrowBtn}
                  onClick={() => scrollAlumni(-1)}
                  aria-label="Scroll alumni stories left"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  className={styles.scrollArrowBtn}
                  onClick={() => scrollAlumni(1)}
                  aria-label="Scroll alumni stories right"
                >
                  &rarr;
                </button>
              </div>
            </div>

            <div ref={alumniTrackRef} className={styles.alumniScrollTrack}>
              {ALUMNI_STORIES.map((story) => (
                <article key={story.name} className={styles.alumniCard}>
                  <div className={styles.alumniVisual}>
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="(max-width: 720px) 85vw, 310px"
                    />
                  </div>
                  <div className={styles.alumniBody}>
                    <div className={styles.transitionStrip}>
                      <span>Pre: {story.before}</span>
                      <strong>&rarr; {story.after}</strong>
                    </div>

                    <div className={styles.alumniTopRow}>
                      <div>
                        <h3>{story.name}</h3>
                        <small>{story.after}</small>
                      </div>
                      <button
                        type="button"
                        className={styles.playStoryBtn}
                        aria-label={`Hear ${story.name} story`}
                        onClick={() => openCallbackModal(`Alumni Story · ${story.name}`, story.after)}
                      >
                        <PlayArrowIcon className={styles.iconSm} />
                      </button>
                    </div>
                    <p className={styles.alumniQuote}>{story.quote}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Explore Your Career Fit */}
        <section className={styles.sectionLight} aria-labelledby="career-fit-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="career-fit-heading" className={styles.sectionTitle}>
                Explore Your Career Fit
              </h2>
              <p className={styles.sectionSubtitle}>
                Compare Indian market salary bands, active job openings, and 10-year projected growth before picking your track.
              </p>
            </div>

            <div className={styles.pillTabsRow} role="tablist" aria-label="Career Fit Domains">
              {(Object.keys(FIT_DATA) as ProgramKey[]).map((key) => {
                const active = activeFit === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`${styles.pillTabBtn} ${active ? styles.pillTabActive : ""}`}
                    onClick={() => setActiveFit(key)}
                  >
                    {FIT_DATA[key].tabLabel}
                  </button>
                );
              })}
            </div>

            <div className={styles.fitCard}>
              <div className={styles.fitLeft}>
                <div>
                  <h3 className={styles.fitTitle}>{fit.title}</h3>
                  <p className={styles.fitDesc}>{fit.desc}</p>
                </div>
                <div className={styles.fitMetrics}>
                  <div>
                    <p className={`${styles.fitNum} ${styles.accentText}`}>{fit.openings}</p>
                    <p className={styles.fitLabel}>Job openings in India</p>
                  </div>
                  <div>
                    <p className={`${styles.fitNum} ${styles.metricGreen}`}>{fit.growth}</p>
                    <p className={styles.fitLabel}>Projected 10+ yr growth</p>
                  </div>
                </div>
              </div>

              <div className={styles.fitRight}>
                <div className={styles.fitRightTop}>
                  <span>AVG. BASE SALARY IN INDIA</span>
                  <small>Updated last month</small>
                </div>
                <div className={styles.fitRolesGrid}>
                  {fit.roles.map(([role, sal]) => (
                    <div key={role} className={styles.fitRoleTile}>
                      <span className={styles.fitRoleName}>{role}</span>
                      <span className={styles.fitRoleSalary}>{sal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Student Views */}
        <section className={styles.sectionSubtle} aria-labelledby="reviews-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="reviews-heading" className={styles.sectionTitle}>
                Student Views
              </h2>
              <p className={styles.sectionSubtitle}>
                Verified reviews from Netcoder learners across online cohorts and our Dharamshala campus.
              </p>
            </div>

            <div className={styles.reviewsGrid}>
              {REVIEWS.map((review) => (
                <article key={review.name} className={styles.reviewCard}>
                  <div>
                    <div className={styles.reviewTop}>
                      <span className={styles.reviewStars}>5.0 ★</span>
                      <span className={styles.reviewTrack}>{review.track}</span>
                    </div>
                    <p className={styles.reviewQuote}>&ldquo;{review.quote}&rdquo;</p>
                  </div>
                  <div className={styles.reviewAuthorRow}>
                    <div className={styles.reviewAvatar}>
                      <Image src={review.image} alt={review.name} width={44} height={44} />
                    </div>
                    <div className={styles.reviewFooter}>
                      <strong>{review.name}</strong>
                      <span>{review.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Recommended Professional Certificates */}
        <section className={styles.sectionLight} aria-labelledby="certs-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderSpread}>
              <div>
                <h2 id="certs-heading" className={styles.sectionTitle}>
                  Recommended Professional Certificates
                </h2>
                <p className={styles.sectionSubtitle}>
                  Most enrolled certification tracks with live mentorship and career placement assistance.
                </p>
              </div>
              <Link href="/courses" className={styles.textLinkInline}>
                Explore all courses &rarr;
              </Link>
            </div>

            <div className={styles.certsGrid}>
              {RECOMMENDED_CERTS.map((cert) => (
                <article key={cert.title} className={styles.certCard}>
                  <div className={styles.certBody}>
                    <div className={styles.certTop}>
                      <span className={styles.pillOrange}>{cert.badge}</span>
                      <span className={styles.ratingGreen}>{cert.rating}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <ul className={styles.certList}>
                      {cert.bullets.map((bullet) => (
                        <li key={bullet}>
                          <CheckIcon className={styles.iconPrimaryXs} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <footer className={styles.certFooter}>
                    <button
                      type="button"
                      className={styles.btnPrimarySm}
                      onClick={() => openCallbackModal("View Course Curriculum", cert.title)}
                    >
                      View Curriculum
                    </button>
                    <Link href={`/login?next=/dashboard/courses/${cert.courseId}`} className={styles.btnSecondarySm}>
                      Select in LMS
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Dharamshala Campus Only */}
        <section id="campus" className={styles.sectionSubtle} aria-labelledby="campus-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="campus-heading" className={styles.sectionTitle}>
                Our Dharamshala Campus
              </h2>
              <p className={styles.sectionSubtitle}>
                Visit Netcoder Technology&apos;s flagship classroom and studio center in Dari, Dharamshala for face-to-face mentorship and 6-month training batches.
              </p>
            </div>

            <div className={styles.campusCard}>
              <div className={styles.campusInfo}>
                <span className={styles.monoEyebrow}>Official Campus HQ</span>
                <h3>Netcoder Dharamshala Center</h3>
                <p>
                  1st Floor, Above Gramin Bank, Near Govt. ITI, Dari, Dharamshala, Himachal Pradesh (176057)
                </p>
                <div className={styles.campusContactRow}>
                  <span className={styles.campusMetaItem}>
                    <MailIcon className={styles.iconPrimaryXs} />
                    <span>info@netcoder.in</span>
                  </span>
                  <span className={styles.campusMetaItem}>
                    <LocationPinIcon className={styles.iconPrimaryXs} />
                    <span>+91 98167 32055 · Mon–Sat, 10 AM–5 PM</span>
                  </span>
                </div>
                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => openCallbackModal("Book Dharamshala Campus Visit")}
                  >
                    Request Campus Visit
                  </button>
                  <Link href="/learning" className={styles.btnSecondary}>
                    Explore Learning Programs
                  </Link>
                </div>
              </div>

              <div className={styles.campusPhotoWrap}>
                <Image
                  src="/images/courses/learning-studio.png"
                  alt="Netcoder Technology Dharamshala classroom and training studio"
                  fill
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 13. Upskill with Free Resources */}
        <section id="resources" className={styles.sectionLight} aria-labelledby="resources-heading">
          <div className={styles.container}>
            <div className={styles.freeResourcesBox}>
              <div className={styles.freeResourcesLeft}>
                <span className={styles.monoEyebrow}>Zero-Cost Learning</span>
                <h2 id="resources-heading" className={styles.freeResourcesTitle}>
                  Upskill with our Free Resources
                </h2>
                <p>
                  Practice with interactive tutorials, code runners, coding quizzes, and downloadable cheat sheets built
                  to lift your career at zero cost.
                </p>
                <Link href="/resources" className={styles.btnPrimary}>
                  <span>Explore Now</span>
                  <ArrowForwardIcon className={styles.iconSm} />
                </Link>
              </div>

              <div className={styles.freeResourcesGrid}>
                <Link href={{ pathname: "/resources", query: { subject: "dsa" } }} className={styles.resourceTile}>
                  <TerminalIcon className={styles.iconPrimary} />
                  <span>DSA Tutorial</span>
                </Link>
                <Link href={{ pathname: "/resources", query: { subject: "python" } }} className={styles.resourceTile}>
                  <CodeBlocksIcon className={styles.iconPrimary} />
                  <span>Python Tutorial</span>
                </Link>
                <Link href={{ pathname: "/resources", query: { subject: "javascript" } }} className={styles.resourceTile}>
                  <CodeBlocksIcon className={styles.iconPrimary} />
                  <span>JavaScript Guide</span>
                </Link>
                <Link href="/resources" className={styles.resourceTile}>
                  <TerminalIcon className={styles.iconPrimary} />
                  <span>Practice Studio</span>
                </Link>
                <Link href="/courses" className={styles.resourceTile}>
                  <QuizIcon className={styles.iconPrimary} />
                  <span>Coding Quizzes</span>
                </Link>
                <a href="#masterclasses" className={styles.resourceTile}>
                  <CastEducationIcon className={styles.iconPrimary} />
                  <span>Masterclasses</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 14. Free Masterclasses */}
        <section id="masterclasses" className={styles.sectionSubtle} aria-labelledby="masterclasses-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderSpread}>
              <div>
                <h2 id="masterclasses-heading" className={styles.sectionTitle}>
                  Free Masterclasses
                </h2>
                <p className={styles.sectionSubtitle}>
                  Expert-led interactive live sessions to deepen your skills before joining a cohort.
                </p>
              </div>
              <Link href="/learning" className={styles.textLinkInline}>
                See all learning formats &rarr;
              </Link>
            </div>

            <div className={styles.masterclassGrid}>
              {MASTERCLASSES.map((session) => (
                <article key={session.title} className={styles.masterclassCard}>
                  <div>
                    <div className={styles.masterclassTop}>
                      <span className={styles.pillGreen}>LIVE WEBINAR</span>
                      <span className={styles.monoMuted}>{session.time}</span>
                    </div>
                    <h3>{session.title}</h3>
                    <p>{session.mentor}</p>
                  </div>
                  <button
                    type="button"
                    className={styles.btnPrimaryFull}
                    onClick={() => openCallbackModal("Reserve Free Masterclass Seat", session.title)}
                  >
                    Reserve Free Seat
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 15. Founder's Message */}
        <section id="founder" className={styles.sectionLight} aria-labelledby="founder-heading">
          <div className={styles.container}>
            <div className={styles.founderCard}>
              <div className={styles.founderImageWrap}>
                <Image
                  src="/images/academy/founder-nitin.jpg"
                  alt="Nitin Kapoor, Founder of Netcoder Technology"
                  fill
                  sizes="(max-width: 960px) 100vw, 320px"
                />
              </div>
              <div className={styles.founderContent}>
                <span className={styles.monoEyebrow}>Founder&apos;s Message</span>
                <h2 id="founder-heading" className={styles.founderTitle}>
                  Bridging Talent Across Bharat with Practical Tech Craft
                </h2>
                <blockquote className={styles.founderQuote}>
                  &ldquo;When we founded Netcoder Technology in Dharamshala in 2016, our mission was clear: bridge the
                  gap between academic classrooms and real industry engineering. Every student &mdash; regardless of
                  city &mdash; deserves hands-on mentorship, live project feedback, and a clear path to a global tech
                  career.&rdquo;
                </blockquote>
                <div className={styles.founderMeta}>
                  <div>
                    <strong>Nitin Kapoor</strong>
                    <span>Founder &amp; Director, Netcoder Technology</span>
                  </div>
                  <span className={styles.monoBadge}>@netcodertech</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 16. Meet the Mentors */}
        <section className={styles.sectionSubtle} aria-labelledby="mentors-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="mentors-heading" className={styles.sectionTitle}>
                Meet the Mentors
              </h2>
              <p className={styles.sectionSubtitle}>
                Learn directly from practicing engineers, data leads, and growth specialists.
              </p>
            </div>

            <div className={styles.mentorsGrid}>
              {MENTORS.map((mentor) => (
                <article key={mentor.name} className={styles.mentorCard}>
                  <div className={styles.mentorPhotoFrame}>
                    <Image
                      src={mentor.avatar}
                      alt={mentor.name}
                      fill
                      sizes="(max-width: 720px) 100vw, 280px"
                    />
                  </div>
                  <div className={styles.mentorCardBody}>
                    <h3>{mentor.name}</h3>
                    <small>{mentor.role}</small>
                    <p>{mentor.exp}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Callback / Enrollment Modal */}
      {modalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHead}>
              <h3 id="callback-modal-title">{modalHeading}</h3>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={() => setModalOpen(false)}
                aria-label="Close callback dialog"
              >
                &times;
              </button>
            </div>

            {modalSubmitted ? (
              <div className={styles.formSuccessBox} role="status">
                <div className={styles.successHeader}>
                  <CheckCircleIcon className={styles.iconMd} />
                  <h3>Request Received!</h3>
                </div>
                <p>
                  Thank you, {modalName}. Our Netcoder mentor desk will call you at {modalPhone} regarding{" "}
                  <strong>{modalProgram}</strong>.
                </p>
                <div className={styles.successActions}>
                  <Link href="/login" className={styles.btnPrimarySm} onClick={() => setModalOpen(false)}>
                    Go to Student LMS &rarr;
                  </Link>
                  <button type="button" className={styles.btnSecondarySm} onClick={() => setModalOpen(false)}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className={styles.modalSubtitle}>
                  Speak with a Netcoder academic counselor for syllabus details, batch timings, and scholarship options.
                </p>
                <form onSubmit={handleModalSubmit} className={styles.demoForm}>
                  <div className={styles.formField}>
                    <label htmlFor="modal-name">Full Name</label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      placeholder="Full Name"
                      value={modalName}
                      onChange={(e) => setModalName(e.target.value)}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label htmlFor="modal-phone">Phone Number (+91)</label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      placeholder="Phone Number (+91)"
                      value={modalPhone}
                      onChange={(e) => setModalPhone(e.target.value)}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label htmlFor="modal-program">Program</label>
                    <select
                      id="modal-program"
                      value={modalProgram}
                      onChange={(e) => setModalProgram(e.target.value)}
                    >
                      <option>Full Stack with AI Engineering</option>
                      <option>Data Science &amp; Analytics</option>
                      <option>Digital Marketing</option>
                      <option>Cyber Security</option>
                      <option>Graphic Design</option>
                    </select>
                  </div>
                  <button type="submit" className={styles.btnPrimaryFull}>
                    Submit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
