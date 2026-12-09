import Link from "next/link";
import styles from "@/app/home.module.css";
import Button from "@/components/ui/Button";
import { ArrowForwardIcon, CodeBlocksIcon, QueryStatsIcon, ShieldLockIcon, WorkspacePremiumIcon } from "../AcademyIcons";

const courses = [
  {
    title: "Full Stack Development",
    description: "Build complete web apps with frontend, backend, and database skills.",
    href: "/fullstack-web-development",
    Icon: CodeBlocksIcon,
  },
  {
    title: "Web Designing",
    description: "Create responsive websites and polished digital experiences.",
    href: "/web-designing",
    Icon: WorkspacePremiumIcon,
  },
  {
    title: "Data Analytics",
    description: "Turn data into clear reports and useful business insights.",
    href: "/data-analytics",
    Icon: QueryStatsIcon,
  },
  {
    title: "Cyber Security",
    description: "Learn practical ways to protect systems, networks, and data.",
    href: "/cyber-security",
    Icon: ShieldLockIcon,
  },
];

export default function TopRatedCoursesSection() {
  return (
    <section className={styles.topRatedSection} aria-labelledby="top-rated-heading" data-scroll-reveal>
      <div className={styles.container}>
        <header className={styles.topRatedHeader}>
          <span className={styles.referenceHeroEyebrow}>Learn by building</span>
          <h2 id="top-rated-heading">Top Rated Courses</h2>
          <p>Explore popular paths and find the skills you want to build next.</p>
        </header>

        <div className={styles.topRatedGrid}>
          {courses.map(({ title, description, href, Icon }) => (
            <Link className={styles.topRatedCard} href={href} key={title}>
              <span className={styles.topRatedIcon}><Icon className={styles.topRatedIconSvg} /></span>
              <span className={styles.topRatedCardBody}>
                <strong>{title}</strong>
                <span className={styles.topRatedDescription}>{description}</span>
                <span className={styles.topRatedLink}>Explore course <ArrowForwardIcon className={styles.topRatedArrow} /></span>
              </span>
            </Link>
          ))}
        </div>

        <div className={styles.topRatedActions}>
          <Button href="/courses">
            <span className={styles.topRatedButtonLabel}>Explore All Courses <ArrowForwardIcon className={styles.topRatedArrow} /></span>
          </Button>
        </div>
      </div>
    </section>
  );
}
