import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Online Full Stack & Native App Development Course in India", description: "Join Netcoder Technology’s Online Full Stack & Native App Development course and learn web development, mobile app development, frontend & backend technologies, APIs, databases, and native app development through live online training." };

const courseHeading = "Online Full Stack & Native App Development Course in India";
const courseDescription = "Join Netcoder Technology’s Online Full Stack & Native App Development course and learn web development, mobile app development, frontend & backend technologies, APIs, databases, and native app development through live online training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Full Stack & Native App Development Course in India";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Full Stack & Native App Development  in India."
  },
  {
    "title": "Tools and workflow",
    "detail": "Practise the tools and workflows used to complete common tasks in this field."
  },
  {
    "title": "Guided project work",
    "detail": "Apply new concepts in structured exercises and practical projects."
  }
];
const courseFaqs = [
  {
    "question": "Who can join Full Stack & App Development course?",
    "answer": "This program is ideal for beginners, college students, and working professionals who want to build websites, web apps, and mobile applications from scratch."
  },
  {
    "question": "Do I need coding experience before joining?",
    "answer": "No prior experience is required. We start from basics like HTML, CSS, and JavaScript, then gradually move to advanced frameworks and backend development."
  },
  {
    "question": "What technologies will I learn?",
    "answer": "You will learn frontend (HTML, CSS, JavaScript, React), backend (Node.js, Express), databases (MongoDB/MySQL), and mobile app development basics."
  },
  {
    "question": "Will I build real projects during the course?",
    "answer": "Yes, you will work on real-world projects like portfolio websites, e-commerce apps, CRUD systems, and full-stack applications for hands-on experience."
  },
  {
    "question": "Will I get a certificate and placement support?",
    "answer": "Yes, you will receive a completion certificate and get guidance for internships, resume building, and job placement opportunities."
  },
  {
    "question": "Do you provide live projects or internships?",
    "answer": "Yes, selected students get internship opportunities and work on live projects to gain real industry experience in full stack and app development."
  }
];

export default function CoursePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="course-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Career-focused training</p>
          <h1 id="course-title">{courseHeading}</h1>
          <p className={styles.lead}>{courseDescription}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={"/contact?course=web-app-online"}>Ask about this course</Link>
            <a className={styles.secondary} href="#course-outline">View course outline</a>
          </div>
        </div>
        <div className={styles.heroImage}>
          <Image src={courseImage} alt={courseImageAlt} width={760} height={520} preload sizes="(max-width: 760px) 100vw, 48vw" />
        </div>
      </section>

      <section className={styles.intro} aria-labelledby="course-intro-title">
        <div>
          <p className={styles.eyebrow}>About the course</p>
          <h2 id="course-intro-title">Learn through a structured, practical path</h2>
        </div>
        <p>{courseDescription}</p>
      </section>

      <section className={styles.outline} id="course-outline" aria-labelledby="outline-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Course outline</p>
          <h2 id="outline-title">Topics you will explore</h2>
          <p>Work through the foundations, tools, and practice topics in a clear sequence.</p>
        </div>
        <ol className={styles.topicList}>
          {courseTopics.map((topic, index) => (
            <li className={styles.topic} key={topic.title}>
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{topic.title}</h3><p>{topic.detail}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Course questions</p>
          <h2 id="faq-title">Frequently asked questions</h2>
        </div>
        <div className={styles.faqList}>
          {courseFaqs.map((faq) => (
            <details className={styles.faqItem} key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="course-cta-title">
        <div><p className={styles.eyebrow}>Next step</p><h2 id="course-cta-title">Interested in this course?</h2><p>Ask the Netcoder team about the syllabus, current batch schedule, and fees.</p></div>
        <Link className={styles.ctaLink} href={"/contact?course=web-app-online"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
