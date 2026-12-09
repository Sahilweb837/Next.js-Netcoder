import styles from "@/app/home.module.css";
import Image from "next/image";
import { REVIEWS } from "../home-data";

export default function StudentViewsSection() {
  return (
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
  );
}
