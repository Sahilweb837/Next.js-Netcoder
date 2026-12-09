import styles from "@/app/home.module.css";
import Image from "next/image";
import { MENTORS } from "../home-data";

export default function MentorsSection() {
  return (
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
  );
}
