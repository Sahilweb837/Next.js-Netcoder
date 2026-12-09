import styles from "@/app/home.module.css";
import Link from "next/link";
import { ArrowForwardIcon } from "../AcademyIcons";
import { CAREER_DOMAINS } from "../home-data";
import { useState } from "react";

export default function CareerPathsSection() {
  const [activeCareerDomain, setActiveCareerDomain] = useState(0);
  const activeDomain = CAREER_DOMAINS[activeCareerDomain];
  return (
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
  );
}
