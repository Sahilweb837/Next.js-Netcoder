import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "On-Campus Courses & 6-Month Bootcamp in Dharamshala | Netcoder Technology", description: "Explore 26+ career-focused On-Campus courses and 6-Month Accelerator Bootcamps in Dharamshala at Netcoder Technology. Practical training, live projects, 1-on-1 mentorship & 100% placement support." };

const courseHeading = "On-Campus Courses & 6-Month Bootcamp in Dharamshala | Netcoder Technology";
const courseDescription = "Explore 26+ career-focused On-Campus courses and 6-Month Accelerator Bootcamps in Dharamshala at Netcoder Technology. Practical training, live projects, 1-on-1 mentorship & 100% placement support.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "On-Campus Courses & 6-Month Bootcamp in Dharamshala | Netcoder Technology";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in On-Campus s & 6-Month Bootcamp in Dharamshala | Netcoder Technology."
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
    "question": "Who can join the On-Campus Courses & 6-Month Bootcamp in Dharamshala | Netcoder Technology program?",
    "answer": "Contact Netcoder Technology to discuss the current prerequisites, schedule, and whether this on-campus courses & 6-month bootcamp in dharamshala | netcoder technology program fits your goals."
  },
  {
    "question": "Is practical work included?",
    "answer": "The program includes guided practice and project work. Contact the team for the current syllabus and batch details."
  },
  {
    "question": "How do I ask about fees and schedule?",
    "answer": "Use the contact link on this page to ask Netcoder Technology about current batches, schedule, and fees."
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
            <Link className={styles.primary} href={"/contact?course=on-campus-courses"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=on-campus-courses"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
