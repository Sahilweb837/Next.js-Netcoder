import styles from "@/app/home.module.css";
import { PLACEMENT_LOGOS, INDUSTRY_LOGOS } from "../CompanyLogos";

export default function PlacementsSection() {
  return (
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
  );
}
