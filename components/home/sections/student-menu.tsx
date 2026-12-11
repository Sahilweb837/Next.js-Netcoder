import styles from "@/app/home.module.css";
import InfiniteMenu, { type InfiniteMenuItem } from "../infinite-menu/InfiniteMenu";

const studentMoments: InfiniteMenuItem[] = [
  {
    image: "/images/academy/learner-certificates.webp",
    title: "Learners celebrating their work",
    description: "A real Netcoder student group marking the end of an internship cohort.",
  },
  {
    image: "/images/academy/classroom-session.webp",
    title: "Learning together",
    description: "Classroom sessions bring mentors and learners together around practical work.",
  },
  {
    image: "/images/academy/workshop-session.webp",
    title: "Hands-on workshops",
    description: "Students practise tools and ideas in guided workshop sessions.",
  },
  {
    image: "/images/academy/student-award.webp",
    title: "Recognizing progress",
    description: "A learner receives a certificate for their internship work.",
  },
];

export default function StudentMenuSection() {
  return (
    <section
      className={styles.studentMenuSection}
      aria-labelledby="student-menu-heading"
      data-scroll-reveal
    >
      <div className={styles.container}>
        <header className={styles.studentMenuHeader}>
          <div>
            <span className={styles.monoEyebrow}>Life at Netcoder Academy</span>
            <h2 id="student-menu-heading">Real learners. Real moments.</h2>
            <p>Explore classroom learning, workshops, and student achievements from our community.</p>
          </div>
        </header>

        <div className={styles.studentMenuStage}>
          <InfiniteMenu
            items={studentMoments}
            count={96}
            tileSize={0.66}
            roundness={0.16}
            zoom={1.55}
            pullBack={0.9}
            stretch={0.55}
            inertia={0.62}
            autoplay={4}
            grayscale
            dim={0.48}
            intro
            showInfo
            advanceOnAction
            theme="light"
            accentColor="#ff684b"
          />
        </div>

      </div>
    </section>
  );
}
