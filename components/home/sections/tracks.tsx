import styles from "@/app/home.module.css";
import Link from "next/link";
import { ArrowForwardIcon } from "../AcademyIcons";
import { MENTORSHIP_PROGRAMS } from "../home-data";
import { useState } from "react";

export default function TracksSection() {
  const [activeMentorship, setActiveMentorship] = useState(0);
  return (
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
  );
}
