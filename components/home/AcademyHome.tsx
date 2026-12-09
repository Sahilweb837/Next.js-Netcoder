"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowForwardIcon,
  CampaignIcon,
  CheckCircleIcon,
  CodeBlocksIcon,
  LocationPinIcon,
  MailIcon,
  PsychologyIcon,
  QueryStatsIcon,
  ShieldLockIcon,
} from "./AcademyIcons";
import { INDUSTRY_LOGOS, PLACEMENT_LOGOS } from "./CompanyLogos";
import styles from "@/app/home.module.css";

gsap.registerPlugin(useGSAP);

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

const MENTORSHIP_PROGRAMS = [
  {
    label: "Full Stack + AI",
    title: "Full Stack Development with AI Engineering",
    description: "Build modern web applications with React, Next.js, backend APIs, databases, and practical AI features.",
    outcomes: ["Mentor-led sessions", "Portfolio projects", "Interview preparation"],
    duration: "24-week track",
    href: "/fullstack-web-development",
  },
  {
    label: "Data & Analytics",
    title: "Data Science & Business Analytics",
    description: "Learn to work with Python, SQL, dashboards, and real datasets through guided analysis projects.",
    outcomes: ["Python and SQL", "Business dashboards", "Project reviews"],
    duration: "Mentored learning track",
    href: "/data-science-online",
  },
  {
    label: "Digital Marketing",
    title: "Digital Marketing",
    description: "Plan and measure campaigns across search, social, and performance channels with hands-on practice.",
    outcomes: ["SEO and content", "Google and Meta Ads", "Campaign analytics"],
    duration: "Mentored learning track",
    href: "/digital-marketing-online",
  },
  {
    label: "Cyber Security",
    title: "Cyber Security & Ethical Hacking",
    description: "Build a foundation in network security, vulnerability testing, and defensive security workflows.",
    outcomes: ["Guided security labs", "Vulnerability testing", "SOC fundamentals"],
    duration: "Mentored learning track",
    href: "/cyber-security",
  },
  {
    label: "Design",
    title: "Graphic, Web & UI/UX Design",
    description: "Practice visual design, web layouts, and user experience through critiques and portfolio projects.",
    outcomes: ["Design fundamentals", "Web and UI practice", "Portfolio feedback"],
    duration: "Mentored learning track",
    href: "/graphic-and-web-designing",
  },
];

const QUIZ_DOMAINS = [
  {
    label: "Build products people use",
    program: "Full Stack Development with AI Engineering",
    href: "/fullstack-web-development",
    resultCopy: "You like turning ideas into working products. This track takes you from your first component to a deployed app with AI features.",
    outcomes: ["Mentor-led build sprints", "Portfolio-ready projects", "Interview preparation"],
  },
  {
    label: "Make sense of messy data",
    program: "Data Science & Business Analytics",
    href: "/data-science-online",
    resultCopy: "You enjoy spotting patterns and explaining what they mean. This track pairs Python and SQL with dashboards and real datasets.",
    outcomes: ["Python, SQL and dashboards", "Real dataset projects", "Business storytelling"],
  },
  {
    label: "Defend systems from attacks",
    program: "Cyber Security & Ethical Hacking",
    href: "/cyber-security",
    resultCopy: "You want to understand how systems break and how to protect them. This track is built around hands-on labs and defensive workflows.",
    outcomes: ["Guided security labs", "Vulnerability testing", "SOC fundamentals"],
  },
  {
    label: "Grow brands with campaigns",
    program: "Digital Marketing",
    href: "/digital-marketing-online",
    resultCopy: "You like connecting products with the right audience. This track covers search, paid social, and the numbers behind every campaign.",
    outcomes: ["SEO and content strategy", "Google and Meta Ads", "Campaign analytics"],
  },
  {
    label: "Design experiences people love",
    program: "Graphic, Web & UI/UX Design",
    href: "/graphic-and-web-designing",
    resultCopy: "You notice the details others miss. This track sharpens visual craft, web layouts, and user experience through real critiques.",
    outcomes: ["UI/UX fundamentals", "Design critiques", "Case-study portfolio"],
  },
];

const QUIZ_FORMATS = [
  "Live online cohort",
  "Dharamshala campus",
  "Mentor-guided, self-paced",
];

const QUIZ_TIMES = [
  "5–8 hours / week",
  "10–15 hours / week",
  "20+ hours / week",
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
    role: "Frontend Developer",
    company: "Razorpay",
    quote: "Transitioned from college projects to shipping production React apps in 24 weeks.",
    image: "/images/academy/alumni-ananya.jpg",
  },
  {
    name: "Rohan Katoch",
    before: "Operations Associate",
    role: "Data Analyst",
    company: "Swiggy",
    quote: "Built 12 SQL and Power BI dashboards with mentor critiques before placement.",
    image: "/images/academy/mentor-sandeep.jpg",
  },
  {
    name: "Meera Rana",
    before: "Content Freelancer",
    role: "Growth Lead",
    company: "Nykaa",
    quote: "Managed real Meta and Google ad budgets during Netcoder’s live growth sprint.",
    image: "/images/academy/alumni-meera.jpg",
  },
  {
    name: "Karan Dogra",
    before: "IT Support Trainee",
    role: "SOC Analyst",
    company: "Infosys",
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

  const homepageRef = useRef<HTMLDivElement>(null);

  const [activeMentorship, setActiveMentorship] = useState(0);
  const [activeCareerDomain, setActiveCareerDomain] = useState(0);
  const [campusMode, setCampusMode] = useState<"campus" | "online">("campus");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalHeading, setModalHeading] = useState("Request a Callback");
  const [modalProgram, setModalProgram] = useState("Full Stack with AI Engineering");
  const [modalName, setModalName] = useState("");
  const [modalPhone, setModalPhone] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [activeAlumniIndex, setActiveAlumniIndex] = useState(0);

  const [quizStep, setQuizStep] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizDomainIndex, setQuizDomainIndex] = useState(0);
  const [quizFormat, setQuizFormat] = useState("");
  const [quizTime, setQuizTime] = useState("");

  const alumniTrackRef = useRef<HTMLDivElement>(null);
  const activeAlumniIndexRef = useRef(0);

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

  function handleModalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!modalName.trim() || !/^\d{10}$/.test(modalPhone)) return;
    setModalSubmitted(true);
  }

  function restartQuiz() {
    setQuizStep(0);
    setQuizComplete(false);
    setQuizDomainIndex(0);
    setQuizFormat("");
    setQuizTime("");
  }

  const quizDomain = QUIZ_DOMAINS[quizDomainIndex];

  function scrollAlumni(direction: -1 | 1) {
    const nextIndex = Math.max(0, Math.min(ALUMNI_STORIES.length - 1, activeAlumniIndexRef.current + direction));
    activeAlumniIndexRef.current = nextIndex;
    setActiveAlumniIndex(nextIndex);
    animateAlumniTo(nextIndex);
  }

  function goToAlumni(index: number) {
    activeAlumniIndexRef.current = index;
    setActiveAlumniIndex(index);
    animateAlumniTo(index);
  }

  function syncActiveAlumni() {
    const track = alumniTrackRef.current;
    if (!track) return;
    const trackLeft = track.getBoundingClientRect().left;
    const cards = Array.from(track.children) as HTMLElement[];
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    if (closestIndex !== activeAlumniIndexRef.current) {
      activeAlumniIndexRef.current = closestIndex;
      setActiveAlumniIndex(closestIndex);
    }
  }

  const activeDomain = CAREER_DOMAINS[activeCareerDomain];

  const { contextSafe } = useGSAP(() => {
    const root = homepageRef.current;
    if (!root) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.registerPlugin(ScrollTrigger);
      const hero = gsap.timeline({ defaults: { ease: "power2.out" } });
      hero
        .fromTo("[data-hero-copy]", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.65 })
        .fromTo("[data-hero-visual]", { autoAlpha: 0, scale: 0.975 }, { autoAlpha: 1, scale: 1, duration: 0.8 }, "-=0.32");

      gsap.utils.toArray<HTMLElement>("[data-scroll-reveal]", root).forEach((section) => {
        gsap.fromTo(section,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-stagger]", root).forEach((group) => {
        const items = Array.from(group.children).filter((item): item is HTMLElement => item instanceof HTMLElement);
        if (!items.length) return;
        gsap.fromTo(items,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.075,
            ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 90%", once: true },
          },
        );
      });
    });

    return () => motion.revert();
  }, { scope: homepageRef });

  const animateAlumniTo = contextSafe((index: number) => {
    const track = alumniTrackRef.current;
    const card = track?.children[index];
    if (!track || !(card instanceof HTMLElement)) return;
    const scrollTarget = track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(track, {
      scrollLeft: scrollTarget,
      duration: reduceMotion ? 0 : 0.68,
      ease: "power3.inOut",
      overwrite: true,
    });
  });

  return (
    <div className={styles.page} ref={homepageRef}>
      <main id="main">
        <section className={`${styles.academyHero} ${styles.referenceHero}`} aria-labelledby="hero-title">
          <div className={styles.container}>
            <div className={styles.referenceHeroCopy} data-hero-copy>
              <p className={styles.referenceHeroEyebrow}>Netcoder Tech Academy <span>|</span> Dharamshala &amp; Online</p>
              <h1 id="hero-title" className={styles.referenceHeroTitle}>
                Upgrade <span>Your Future</span><br />with IT Skills
              </h1>
              <p className={styles.referenceHeroDescription}>
                Build in-demand skills with hands-on courses, experienced mentors, and projects shaped around real work.
              </p>
              <a href="/courses" className={styles.referenceHeroButton}>
                Get started <ArrowForwardIcon className={styles.iconSm} />
              </a>
              <nav className={styles.heroSkillChips} aria-label="Explore skills">
                {["UI/UX Design", "Software Testing", "Web Development", "Cyber Security", "Data Analytics", "Digital Marketing", "Python", "DevOps"].map((skill) => (
                  <a href="/courses" key={skill}>{skill}</a>
                ))}
              </nav>
            </div>

            <div className={styles.heroBento} data-hero-visual>
              <figure className={`${styles.heroBentoPhoto} ${styles.heroBentoStudent}`}>
                <Image src="/site-assets/images/netcoder classroom.webp" alt="Students learning together in a Netcoder classroom" fill priority sizes="(max-width: 700px) 45vw, 22vw" />
                <figcaption>Learn together. Build with confidence.</figcaption>
              </figure>
              <article className={`${styles.heroBentoStat} ${styles.heroBentoLearners}`}>
                <strong>45,000+</strong><span>learners trained</span>
              </article>
              <figure className={`${styles.heroBentoPhoto} ${styles.heroBentoWorkshop}`}>
                <Image src="/site-assets/images/Internship-Students.webp" alt="Netcoder learners celebrating their course projects" fill sizes="(max-width: 700px) 50vw, 28vw" />
              </figure>
              <article className={`${styles.heroBentoStat} ${styles.heroBentoMentors}`}>
                <strong>1:1</strong><span>mentor guidance</span>
              </article>
              <a href="/courses" className={styles.heroBentoCta}>
                <span>Find your next step</span>
                <strong>Choose a course that moves you forward.</strong>
                <span className={styles.heroBentoCtaLink}>Explore courses <ArrowForwardIcon className={styles.iconSm} /></span>
              </a>
            </div>
          </div>
        </section>

        <section className={styles.programSpotlightSection} aria-labelledby="mentorship-heading" data-scroll-reveal>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.partnersEyebrow}>Mentorship programs</span>
              <h2 id="mentorship-heading" className={styles.sectionTitle}>Choose a track. Build real skills.</h2>
              <p className={styles.sectionSubtitle}>Explore guided programs shaped around practical work and the next step you want to take.</p>
            </div>
            <div className={styles.programSpotlightTabs} role="group" aria-label="Mentorship program tracks">
              {MENTORSHIP_PROGRAMS.map((program, index) => (
                <button
                  key={program.label}
                  type="button"
                  aria-pressed={activeMentorship === index}
                  className={activeMentorship === index ? styles.programSpotlightTabActive : styles.programSpotlightTab}
                  onClick={() => setActiveMentorship(index)}
                >
                  {program.label}
                </button>
              ))}
            </div>
            <article className={styles.programSpotlightCard} aria-live="polite">
              <div className={styles.programSpotlightCopy}>
                <span className={styles.programSpotlightKicker}>Netcoder mentorship</span>
                <h3>{MENTORSHIP_PROGRAMS[activeMentorship].title}</h3>
                <p>{MENTORSHIP_PROGRAMS[activeMentorship].description}</p>
                <ul>
                  {MENTORSHIP_PROGRAMS[activeMentorship].outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                </ul>
                <div className={styles.programSpotlightActions}>
                  <Link href={MENTORSHIP_PROGRAMS[activeMentorship].href} className={styles.btnPrimary}>Explore this program <ArrowForwardIcon className={styles.iconSm} /></Link>
                  <span>{MENTORSHIP_PROGRAMS[activeMentorship].duration}</span>
                </div>
              </div>
              <div className={styles.programBlueprint} aria-hidden="true">
                <span>LEARNING PATH</span>
                {MENTORSHIP_PROGRAMS[activeMentorship].outcomes.map((outcome, index) => (
                  <div key={outcome}><b>0{index + 1}</b><strong>{outcome}</strong></div>
                ))}
                <span className={styles.blueprintFooter}>NETCODER · DHARAMSHALA + ONLINE</span>
              </div>
            </article>
          </div>
        </section>

        {/* 3. Explore Top Career Domains */}
        <section className={styles.sectionSubtle} aria-labelledby="domains-heading" data-scroll-reveal>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="domains-heading" className={styles.sectionTitle}>
                Explore career paths
              </h2>
              <p className={styles.sectionSubtitle}>
                  Compare the skills used across technology, data, security, and marketing, then explore a related Netcoder program.
              </p>
            </div>

            <div className={styles.careerTabs} role="group" aria-label="Career paths">
              {CAREER_DOMAINS.map((domain, index) => (
                <button
                  key={domain.title}
                  type="button"
                  aria-pressed={activeCareerDomain === index}
                  className={activeCareerDomain === index ? styles.careerTabActive : styles.careerTab}
                  onClick={() => setActiveCareerDomain(index)}
                >
                  {domain.title}
                </button>
              ))}
            </div>
            <article className={styles.careerPanel} aria-live="polite">
              <span className={styles.iconSquare}><activeDomain.Icon className={styles.domainIcon} /></span>
              <div className={styles.careerPanelCopy}>
                <span className={styles.programSpotlightKicker}>Explore the field</span>
                <h3>{activeDomain.title}</h3>
                <p>{activeDomain.desc}</p>
                <div className={styles.domainSkills} aria-label="Related skills">
                  {activeDomain.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
              <Link className={styles.careerPanelLink} href={`/courses#program-${activeDomain.courseId}`}>
                View related courses <ArrowForwardIcon className={styles.iconSm} />
              </Link>
            </article>
            <Link
              href="/dashboard/explore"
              className={styles.domainsExploreButton}
            >
              Explore all courses
            </Link>
          </div>
        </section>

        {/* 3b. Interactive Path Finder */}
        <section className={styles.pathFinderSection} aria-labelledby="pathfinder-heading" data-scroll-reveal>
          <div className={`${styles.container} ${styles.pathFinderLayout}`}>
            <div className={styles.pathFinderIntro}>
              <span className={styles.pathFinderEyebrow}>Path finder · 60 seconds</span>
              <h2 id="pathfinder-heading" className={styles.pathFinderTitle}>
                Find your lane.<br /><span>Then build your proof.</span>
              </h2>
              <p className={styles.pathFinderDescription}>
                Answer three quick questions and we&apos;ll point you to the Netcoder track that fits your interest, your learning style, and your pace.
              </p>
              <ol className={styles.pathFinderSteps}>
                {["What pulls you in", "How you learn best", "Time you can give"].map((item, index) => (
                  <li key={item} className={index === quizStep && !quizComplete ? styles.pathFinderStepActive : undefined}>
                    <span>0{index + 1}</span>
                    <strong>{item}</strong>
                  </li>
                ))}
              </ol>
              <p className={styles.pathFinderNote}>Three questions. No email. Instant result.</p>
            </div>

            <div className={styles.pathFinderCard}>
              <div className={styles.pathFinderCardTop}>
                <span>{quizComplete ? "Your best-fit track" : `Question 0${quizStep + 1} / 03`}</span>
                <div className={styles.pathFinderDots} aria-hidden="true">
                  {[0, 1, 2].map((index) => (
                    <span key={index} className={index <= (quizComplete ? 2 : quizStep) ? styles.pathFinderDotActive : styles.pathFinderDot} />
                  ))}
                </div>
              </div>

              {quizComplete ? (
                <div className={styles.pathFinderResult} role="status">
                  <span className={styles.pathFinderBadge}>Recommended for you</span>
                  <h3>{quizDomain.program}</h3>
                  <p>{quizDomain.resultCopy}</p>
                  <div className={styles.pathFinderAnswers}>
                    <span>{quizDomain.label}</span>
                    <span>{quizFormat}</span>
                    <span>{quizTime}</span>
                  </div>
                  <ul>
                    {quizDomain.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                  </ul>
                  <div className={styles.pathFinderActions}>
                    <Link href={quizDomain.href} className={styles.pathFinderPrimary}>
                      Explore this track <ArrowForwardIcon className={styles.iconSm} />
                    </Link>
                    <button
                      type="button"
                      className={styles.pathFinderSecondary}
                      onClick={() => openCallbackModal("Talk to a counselor", quizDomain.program)}
                    >
                      Talk to a counselor
                    </button>
                  </div>
                  <button type="button" className={styles.pathFinderRestart} onClick={restartQuiz}>
                    Start over
                  </button>
                </div>
              ) : (
                <div className={styles.pathFinderQuestion} key={quizStep}>
                  <h3>
                    {quizStep === 0 && "Which problem would you love to solve?"}
                    {quizStep === 1 && "How do you want to learn?"}
                    {quizStep === 2 && "How much time can you commit each week?"}
                  </h3>
                  <p>
                    {quizStep === 0 && "Pick the one that sounds most like you. There is no wrong answer."}
                    {quizStep === 1 && "We run the same curriculum online and at our Dharamshala campus."}
                    {quizStep === 2 && "Be honest. A steady pace beats a heroic first week."}
                  </p>
                  <div className={styles.pathFinderOptions}>
                    {quizStep === 0 && QUIZ_DOMAINS.map((domain, index) => (
                      <button
                        key={domain.label}
                        type="button"
                        className={styles.pathFinderOption}
                        onClick={() => { setQuizDomainIndex(index); setQuizStep(1); }}
                      >
                        {domain.label}
                        <span aria-hidden="true">→</span>
                      </button>
                    ))}
                    {quizStep === 1 && QUIZ_FORMATS.map((format) => (
                      <button
                        key={format}
                        type="button"
                        className={styles.pathFinderOption}
                        onClick={() => { setQuizFormat(format); setQuizStep(2); }}
                      >
                        {format}
                        <span aria-hidden="true">→</span>
                      </button>
                    ))}
                    {quizStep === 2 && QUIZ_TIMES.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={styles.pathFinderOption}
                        onClick={() => { setQuizTime(time); setQuizComplete(true); }}
                      >
                        {time}
                        <span aria-hidden="true">→</span>
                      </button>
                    ))}
                  </div>
                  <p className={styles.pathFinderFootnote}>
                    Your answers stay in this browser. Nothing is submitted until you ask for a callback.
                  </p>
                  {quizStep > 0 && (
                    <button type="button" className={styles.pathFinderBack} onClick={() => setQuizStep(quizStep - 1)}>
                      <span aria-hidden="true">←</span> Back
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. Student Placements and Industry Demand */}
        <section className={styles.partnersSection} aria-label="Student placements and industry demand" data-scroll-reveal>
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

        {/* 5. Student course discovery showcase */}
        <section className={styles.showcaseSection} aria-labelledby="showcase-title">
          <div className={`${styles.container} ${styles.showcaseLayout}`}>
            <div className={styles.showcaseCopy} data-showcase-copy>
              <p className={styles.referenceHeroEyebrow}>Your next chapter starts here</p>
              <h2 id="showcase-title" className={styles.showcaseTitle}>Build.<br />Ship.<br />Get hired.</h2>
              <form action="/courses" method="get" className={styles.showcaseSearch}>
                <label className={styles.showcaseSrOnly} htmlFor="showcase-course-search">Find a course</label>
                <input id="showcase-course-search" name="q" type="search" placeholder="Find Your Passion" />
                <button type="submit">Go</button>
              </form>
            </div>

            <div className={styles.showcaseVisual} data-showcase-visual>
              <a href="/fullstack-web-development" className={`${styles.showcaseCard} ${styles.showcaseFeature}`}>
                <Image src="/images/academy/alumni-ananya.jpg" alt="Netcoder learner building a full stack project" fill sizes="(max-width: 700px) 68vw, 32vw" />
                <span className={styles.showcaseShade} />
                <span className={styles.showcaseFeatureCopy}><strong>Full Stack Development</strong><small>120+ lessons</small></span>
              </a>
              <a href="/data-science-online" className={`${styles.showcaseCard} ${styles.showcaseNarrow} ${styles.showcaseWriting}`}>
                <Image src="/images/academy/mentor-sandeep.jpg" alt="Mentor guiding a data science learner" fill sizes="(max-width: 700px) 15vw, 9vw" />
                <span className={styles.showcaseShade} /><span className={styles.showcaseVertical}>Data Science</span>
              </a>
              <a href="/graphic-and-web-designing" className={`${styles.showcaseCard} ${styles.showcaseNarrow} ${styles.showcaseBusiness}`}>
                <Image src="/images/academy/mentor-pallavi.jpg" alt="Design mentor reviewing a learner's portfolio" fill sizes="(max-width: 700px) 15vw, 9vw" />
                <span className={styles.showcaseShade} /><span className={styles.showcaseVertical}>UI/UX Design</span>
              </a>
              <p className={styles.showcaseCaption}>Mentor-led classes, live projects, and lifetime access to <strong>recorded sessions.</strong></p>
            </div>
          </div>
        </section>

        {/* 8. Horizontal Scrollable Alumni Success Stories (WSCubeTech Style Before -> After Transitions) */}
        <section className={`${styles.sectionSubtle} ${styles.alumniSection}`} aria-labelledby="alumni-heading" data-scroll-reveal>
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

            <div ref={alumniTrackRef} className={styles.alumniScrollTrack} data-scroll-stagger>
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
                      <strong><span aria-hidden="true">&rarr;</span> {story.role}</strong>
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
        <section className={styles.sectionSubtle} aria-labelledby="reviews-heading" data-scroll-reveal>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 id="reviews-heading" className={styles.sectionTitle}>
                Student Views
              </h2>
              <p className={styles.sectionSubtitle}>
                Verified reviews from Netcoder learners across online cohorts and our Dharamshala campus.
              </p>
            </div>

            <div className={styles.reviewsGrid} data-scroll-stagger>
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
        <section id="campus" className={styles.sectionSubtle} aria-labelledby="campus-heading" data-scroll-reveal>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.partnersEyebrow}>Learn your way</span>
              <h2 id="campus-heading" className={styles.sectionTitle}>Join us on campus or online</h2>
              <p className={styles.sectionSubtitle}>
                Choose the learning setup that works for you and explore the next step with our team.
              </p>
            </div>

            <div className={styles.campusTabs} role="group" aria-label="Learning locations">
              <button type="button" aria-pressed={campusMode === "campus"} className={campusMode === "campus" ? styles.campusTabActive : styles.campusTab} onClick={() => setCampusMode("campus")}>Dharamshala campus</button>
              <button type="button" aria-pressed={campusMode === "online"} className={campusMode === "online" ? styles.campusTabActive : styles.campusTab} onClick={() => setCampusMode("online")}>Live online</button>
            </div>

            <div className={styles.campusCard} aria-live="polite">
              <div className={styles.campusInfo}>
                <span className={styles.monoEyebrow}>{campusMode === "campus" ? "Official Campus HQ" : "Live online learning"}</span>
                <h3>{campusMode === "campus" ? "Netcoder Dharamshala Center" : "Learn with Netcoder from anywhere"}</h3>
                <p>{campusMode === "campus"
                  ? "1st Floor, Above Gramin Bank, Near Govt. ITI, Dari, Dharamshala, Himachal Pradesh (176057)"
                  : "Join instructor-led sessions online, work through practical assignments, and get feedback from your mentor."}</p>
                <div className={styles.campusContactRow}>
                  <span className={styles.campusMetaItem}>
                    <MailIcon className={styles.iconPrimaryXs} />
                    <span>info@netcoder.in</span>
                  </span>
                  {campusMode === "campus" && <span className={styles.campusMetaItem}>
                    <LocationPinIcon className={styles.iconPrimaryXs} />
                    <span>+91 98167 32055 · Mon–Sat, 10 AM–5 PM</span>
                  </span>}
                </div>
                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => openCallbackModal(campusMode === "campus" ? "Book Dharamshala Campus Visit" : "Ask about online classes")}
                  >
                    {campusMode === "campus" ? "Request campus visit" : "Talk to a counselor"}
                  </button>
                  <Link href={campusMode === "campus" ? "/learning" : "/web-app-online"} className={styles.btnSecondary}>
                    {campusMode === "campus" ? "Explore campus programs" : "Explore online programs"}
                  </Link>
                </div>
              </div>

              <div className={styles.campusPhotoWrap}>
                <Image
                  src={campusMode === "campus" ? "/images/courses/learning-studio.png" : "/images/auth/hero-headphones.webp"}
                  alt={campusMode === "campus" ? "Learners working together in a classroom" : "A learner joining an online class"}
                  fill
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 15. Founder's Message */}
        <section id="founder" className={styles.sectionLight} aria-labelledby="founder-heading" data-scroll-reveal>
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
        <section className={styles.sectionSubtle} aria-labelledby="mentors-heading" data-scroll-reveal>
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
