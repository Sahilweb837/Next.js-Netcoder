"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  ArrowForwardIcon,
  CampaignIcon,
  CheckCircleIcon,
  CodeBlocksIcon,
  GroupsIcon,
  LocationPinIcon,
  MailIcon,
  PsychologyIcon,
  QueryStatsIcon,
  ShieldLockIcon,
  TerminalIcon,
  WorkspacePremiumIcon,
} from "./AcademyIcons";
import { INDUSTRY_LOGOS, PLACEMENT_LOGOS } from "./CompanyLogos";
import ExploreCoursesView from "@/components/lms/ExploreCoursesView";
import styles from "@/app/home.module.css";

const CAMPUS_PROGRAM_GROUPS = [
  {
    label: "Design & Multimedia Courses",
    courses: ["Graphic Designing", "Web Designing", "UI & UX Design", "2D/3D Animation", "Motion Graphics", "Graphics & Web Designing", "Digital Content Creator", "Auto CAD"],
  },
  {
    label: "CMS & Web Technologies Courses",
    courses: ["Web Development", "Full Stack Development", "MERN Stack", "MEAN Stack", "PHP Training", "WordPress"],
  },
  {
    label: "Digital Marketing Courses",
    courses: ["Digital Marketing", "Social Media Marketing", "SEO Course"],
  },
  {
    label: "Professional Training Courses",
    courses: ["Data Science & Business Analytics", "Data Science & Machine Learning", "Data Analytics", "Complete Cyber Security Course", "Ethical Hacking", "Software Engineering With Python"],
  },
  {
    label: "Additional Courses",
    courses: ["System Design & Operating Systems", "Algorithm & Data Structures In Python", "DevOps Course"],
  },
];

const ONLINE_PROGRAMS = ["Full Stack & Apps", "Digital Marketing", "Data Science", "Data Analytics", "Ethical Hacking"];

type ProgramGroup = { label: string; courses: string[] };

function ProgramPicker({
  value,
  groups,
  onChange,
}: {
  value: string;
  groups: ProgramGroup[];
  onChange: (course: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) optionsRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, [open]);

  function moveOptionFocus(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const options = Array.from(optionsRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    if (!options.length) return;
    event.preventDefault();
    const currentIndex = options.indexOf(document.activeElement as HTMLButtonElement);
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? options.length - 1
        : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
    options[nextIndex].focus();
  }

  return (
    <div className={`${styles.formField} ${styles.programPicker}`} ref={pickerRef}>
      <label id="hero-course-label">Select Program</label>
      <button
        type="button"
        ref={triggerRef}
        className={styles.programPickerTrigger}
        aria-labelledby="hero-course-label hero-course-current"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="hero-course-options"
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span id="hero-course-current">{value}</span>
        <span className={styles.programPickerChevron} aria-hidden="true" />
      </button>
      {open && (
        <div
          id="hero-course-options"
          ref={optionsRef}
          className={styles.programPickerMenu}
          role="listbox"
          aria-labelledby="hero-course-label"
          onKeyDown={moveOptionFocus}
        >
          {groups.map((group) => (
            <div key={group.label} role="group" aria-label={group.label} className={styles.programPickerGroup}>
              <p>{group.label}</p>
              {group.courses.map((course) => (
                <button
                  key={course}
                  type="button"
                  role="option"
                  aria-selected={value === course}
                  className={styles.programPickerOption}
                  onClick={() => {
                    onChange(course);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  {course}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const CAREER_DOMAINS: Array<{
  title: string;
  desc: string;
  skills: string[];
  courseId: string;
  Icon: typeof CampaignIcon;
}> = [
  {
    title: "Full Stack Development",
    desc: "Build complete web applications, from responsive interfaces to APIs and databases. Learn to ship projects that work in the real world.",
    skills: ["React & Next.js", "Backend APIs", "Databases"],
    courseId: "web-development",
    Icon: CodeBlocksIcon,
  },
  {
    title: "Data Science & Analytics",
    desc: "Turn raw data into useful insights with Python, SQL, and dashboards. Practice analysis and prediction on real datasets.",
    skills: ["Python & SQL", "Power BI", "Machine Learning"],
    courseId: "data-science",
    Icon: QueryStatsIcon,
  },
  {
    title: "Cyber Security",
    desc: "Understand how systems are attacked and defended. Work through hands-on labs covering network security, testing, and incident response.",
    skills: ["Ethical Hacking", "VAPT", "SOC Basics"],
    courseId: "cyber-security",
    Icon: ShieldLockIcon,
  },
  {
    title: "Digital Marketing",
    desc: "Plan and run campaigns that help businesses reach the right people. Learn search, paid ads, and performance measurement.",
    skills: ["SEO", "Google & Meta Ads", "Analytics"],
    courseId: "digital-marketing",
    Icon: CampaignIcon,
  },
  {
    title: "AI & Automation",
    desc: "Create practical AI tools with Python, language models, and automated workflows. Build projects that solve specific business problems.",
    skills: ["Python", "LLM Apps", "Automation"],
    courseId: "python-programming",
    Icon: PsychologyIcon,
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
    specialty: "Full Stack & AI Architecture",
    experience: "11+ yrs",
    exp: "Full Stack & AI Architecture · 11+ yrs",
  },
  {
    avatar: "/images/academy/mentor-pallavi.jpg",
    name: "Pallavi Chandra",
    role: "Lead Data Mentor",
    specialty: "Data Science & ML",
    experience: "9+ yrs",
    exp: "Data Science & ML Lead · 9+ yrs",
  },
  {
    avatar: "/images/academy/mentor-sandeep.jpg",
    name: "Sandeep Bhati",
    role: "Growth Strategy Lead",
    specialty: "Performance Marketing",
    experience: "8+ yrs",
    exp: "Performance Marketing · 8+ yrs",
  },
  {
    avatar: "/images/academy/mentor-ayushi.jpg",
    name: "Ayushi Jain",
    role: "Security Lead",
    specialty: "Cyber Security & SOC",
    experience: "8+ yrs",
    exp: "Cyber Security & SOC · 8+ yrs",
  },
];

export default function AcademyHome() {


  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoMode, setDemoMode] = useState("Offline / Classroom");
  const [demoCourse, setDemoCourse] = useState(CAMPUS_PROGRAM_GROUPS[0].courses[0]);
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
    if (!demoName.trim() || !/^\d{10}$/.test(demoPhone)) return;
    setDemoSubmitted(true);
  }

  function handleModalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!modalName.trim() || !/^\d{10}$/.test(modalPhone)) return;
    setModalSubmitted(true);
  }

  function scrollAlumni(direction: -1 | 1) {
    const el = alumniTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: "smooth" });
  }

  return (
    <div className={styles.page}>
      <main id="main">
        <section className={styles.academyHero} aria-labelledby="hero-title">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroLeft}>
                <p className={styles.heroLocation}><span>4.9 ★</span> Dharamshala &amp; Online</p>
                <h1 id="hero-title" className={styles.heroHeading}>
                  Build projects.<br />Build your <em>career.</em>
                </h1>
                <p className={styles.heroSubtitle}>
                  Work on live client projects with industry mentors. Build a portfolio and prepare for interviews, online or at our Dharamshala campus.
                </p>
                <div className={styles.heroActions}>
                  <a href="#domains-heading" className={styles.btnPrimary}>Explore programs <ArrowForwardIcon className={styles.iconSm} /></a>
                  <a href="#campus" className={styles.heroCampusLink}>Visit our campus &rarr;</a>
                </div>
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

              </div>

              <aside className={styles.heroRight} aria-labelledby="demo-form-title">
                <div className={styles.demoCard}>
                  <div>
                    <h2 id="demo-form-title" className={styles.demoTitle}>
                      Book a free demo class
                    </h2>
                    <p className={styles.demoSubtitle}>
                      Choose a program and tell us how to reach you.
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
                          onChange={(e) => setDemoName(e.target.value.replace(/[^\p{L}\p{M} ]/gu, ""))}
                        />
                      </div>

                      <div className={styles.formRowTwo}>
                        <div className={styles.formField}>
                          <label htmlFor="hero-phone">Phone (+91)</label>
                          <input
                            id="hero-phone"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            pattern="[0-9]{10}"
                            title="Enter a 10-digit phone number"
                            required
                            placeholder="9876543210"
                            value={demoPhone}
                            onChange={(e) => setDemoPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                          />
                        </div>
                        <div className={styles.formField}>
                          <label htmlFor="hero-mode">Preferred Mode</label>
                          <select
                            id="hero-mode"
                            value={demoMode}
                            onChange={(e) => {
                              const mode = e.target.value;
                              setDemoMode(mode);
                              setDemoCourse(mode === "Offline / Classroom" ? CAMPUS_PROGRAM_GROUPS[0].courses[0] : ONLINE_PROGRAMS[0]);
                            }}
                          >
                            <option>Offline / Classroom</option>
                            <option>Online (Live)</option>
                            <option>Hybrid</option>
                          </select>
                        </div>
                      </div>

                      <ProgramPicker
                        value={demoCourse}
                        groups={demoMode === "Offline / Classroom"
                          ? CAMPUS_PROGRAM_GROUPS
                          : [{ label: "Online Professional Courses", courses: ONLINE_PROGRAMS }]}
                        onChange={setDemoCourse}
                      />

                      <button type="submit" className={styles.btnPrimaryFull}>
                        <span>Book Free Demo Class</span>
                        <ArrowForwardIcon className={styles.iconSm} />
                      </button>
                    </form>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </section>



        {/* 3. Explore Top Career Domains */}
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
              {CAREER_DOMAINS.slice(0, 4).map(({ title, desc, skills, courseId, Icon }) => (
                <Link
                  key={title}
                  className={styles.domainCard}
                  href={`/courses#program-${courseId}`}
                >
                  <div className={styles.domainCardTop}>
                    <span className={styles.iconSquare}>
                      <Icon className={styles.domainIcon} />
                    </span>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    <div className={styles.domainSkills} aria-label="Key skills">
                      {skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </div>
                  <span className={styles.domainAction}>
                    <span>See Programs</span>
                    <ArrowForwardIcon className={styles.iconXs} />
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/dashboard/explore"
              className={styles.domainsExploreButton}
            >
              Explore all courses
            </Link>
          </div>
        </section>

        {/* 4. Student Placements and Industry Demand */}
        <section className={styles.partnersSection} aria-label="Student placements and industry demand">
          <div className={styles.container}>
            <div className={styles.partnersBlock} aria-labelledby="placements-heading">
              <header className={styles.partnersHeader}>
                <span className={styles.partnersEyebrow}>Student Placements</span>
                <h2 id="placements-heading" className={styles.partnersTitle}>Where Our Students Are Placed</h2>
                <p className={styles.partnersDescription}>
                  Our students have successfully launched their careers with growing technology companies, digital agencies, and innovative startups across different industries.
                </p>
              </header>

              <div className={styles.placementLogoRows} aria-label="Companies where students have been placed">
                {[PLACEMENT_LOGOS.slice(0, 6), PLACEMENT_LOGOS.slice(6)].map((row, rowIndex) => (
                  <div key={rowIndex} className={rowIndex === 1 ? styles.logoViewport + " " + styles.logoViewportReverse : styles.logoViewport}>
                    <div className={`${styles.logoTrack} ${styles.placementLogoTrack}`}>
                      {[0, 1, 2].map((repeat) => (
                        <div key={repeat} className={styles.logoSet} aria-hidden={repeat > 0}>
                          {row.map((logo) => (
                            <div key={logo.name} className={styles.companyLogoCard}>
                              <img src={logo.src} alt={repeat === 0 ? logo.name : ""} loading="lazy" />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.industryBlock} aria-labelledby="industry-heading">
              <header className={styles.partnersHeader}>
                <span className={styles.partnersEyebrow}>Industry Demand</span>
                <h2 id="industry-heading" className={styles.partnersTitle}>Companies With High Demand For Skilled Professionals</h2>
                <p className={styles.partnersDescription}>
                  These leading organizations consistently seek talented professionals with strong technical, design, marketing, and business skills.
                </p>
              </header>

              <div className={styles.logoViewport} aria-label="Companies with demand for skilled professionals">
                <div className={styles.logoTrack}>
                  {[...INDUSTRY_LOGOS, ...INDUSTRY_LOGOS].map((logo, index) => (
                    <div key={logo.name + "-" + index} className={styles.companyLogoCard}>
                      <img
                        src={logo.src}
                        alt={index < INDUSTRY_LOGOS.length ? logo.name : ""}
                        aria-hidden={index >= INDUSTRY_LOGOS.length}
                        className={logo.name === "Apple" ? styles.appleCompanyLogo : undefined}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Explore Netcoder LMS Courses */}
        <section id="home-courses" className={styles.sectionSubtle} aria-labelledby="featured-courses-heading">
          <div className={styles.container}>
            <div className={styles.sectionHeaderSpread}>
              <div>
                <h2 id="featured-courses-heading" className={styles.sectionTitle}>
                  Explore Netcoder LMS Courses
                </h2>
                <p className={styles.sectionSubtitle}>
                  Browse the full LMS course list, filter by category, search by skill, and move through the catalog with pagination.
                </p>
              </div>
              <Link href="/courses" className={styles.btnSecondary}>
                <span>Full Catalog &amp; Labs</span>
                <ArrowForwardIcon className={styles.iconSm} />
              </Link>
            </div>
            <ExploreCoursesView embedded />
          </div>
        </section>

        {/* 8. Horizontal Scrollable Alumni Success Stories (WSCubeTech Style Before -> After Transitions) */}
        <section className={`${styles.sectionSubtle} ${styles.alumniSection}`} aria-labelledby="alumni-heading">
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
              {ALUMNI_STORIES.map((story, index) => (
                <article key={story.name} className={styles.alumniCard}>
                  <div className={styles.alumniVisual}>
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="(max-width: 720px) 85vw, 310px"
                    />
                    <span className={styles.alumniStoryIndex}>STORY 0{index + 1}</span>
                    <div className={styles.alumniJourney}>
                      <span>{story.before}</span>
                      <strong><span aria-hidden="true">&rarr;</span> {story.after}</strong>
                    </div>
                  </div>
                  <div className={styles.alumniBody}>
                    <div className={styles.alumniTopRow}>
                      <div>
                        <h3>{story.name}</h3>
                        <small>Netcoder learner</small>
                      </div>
                    </div>
                    <blockquote className={styles.alumniQuote}>{story.quote}</blockquote>
                  </div>
                </article>
              ))}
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
            <div className={styles.mentorsIntro}>
              <div className={styles.mentorsIntroCopy}>
                <span className={styles.mentorsEyebrow}>THE PEOPLE BEHIND YOUR PROGRESS</span>
                <h2 id="mentors-heading" className={styles.mentorsTitle}>
                  Meet the mentors who <span>make it practical.</span>
                </h2>
                <p className={styles.mentorsSubtitle}>
                  Learn directly from practicing engineers, data leads, and growth specialists.
                  Get guidance from people who bring real industry experience into every session.
                </p>
              </div>
              <div className={styles.mentorsCount} aria-label="Four mentors">
                <strong>04</strong>
                <span>MENTORS<br />ONE SHARED GOAL</span>
              </div>
            </div>

            <div className={styles.mentorsGrid}>
              {MENTORS.map((mentor, index) => (
                <article key={mentor.name} className={styles.mentorCard}>
                  <div className={styles.mentorPhotoFrame}>
                    <Image
                      src={mentor.avatar}
                      alt={mentor.name}
                      fill
                      sizes="(max-width: 720px) 100vw, 280px"
                    />
                    <span className={styles.mentorNumber} aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className={styles.mentorExperience}>{mentor.experience}</span>
                  </div>
                  <div className={styles.mentorCardBody}>
                    <span className={styles.mentorSpecialty}>{mentor.specialty}</span>
                    <h3>{mentor.name}</h3>
                    <p>{mentor.role}</p>
                    <span className={styles.mentorCardRule} aria-hidden="true" />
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
                      onChange={(e) => setModalName(e.target.value.replace(/[^\p{L}\p{M} ]/gu, ""))}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label htmlFor="modal-phone">Phone Number (+91)</label>
                    <input
                      id="modal-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Enter a 10-digit phone number"
                      required
                      placeholder="9876543210"
                      value={modalPhone}
                      onChange={(e) => setModalPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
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
