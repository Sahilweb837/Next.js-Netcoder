import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Online Data Analytics Course | Power BI & SQL Training", description: "Join Netcoder Technology’s Online Data Analytics Course and learn Power BI, SQL, Excel, dashboard creation, reporting, and data visualization through live online training and practical projects." };

const courseHeading = "Online Data Analytics Course | Power BI & SQL Training";
const courseDescription = "Join Netcoder Technology’s Online Data Analytics Course and learn Power BI, SQL, Excel, dashboard creation, reporting, and data visualization through live online training and practical projects.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Data Analytics Course | Power BI & SQL Training";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Data Analytics  | Power BI & SQL."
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
    "question": "How Are Online Data Analytics Classes Conducted?",
    "answer": "Our online classes are conducted through live interactive sessions with expert mentors, practical demonstrations, assignments, and real-time doubt support to ensure an effective learning experience."
  },
  {
    "question": "Is This Online Course Beginner Friendly?",
    "answer": "Yes, this training program is designed for beginners, students, graduates, and working professionals who want to build practical skills in analytics, reporting, and data visualization."
  },
  {
    "question": "Which Analytics Tools Will I Learn?",
    "answer": "The course covers Excel, Power BI, SQL, dashboard creation, reporting tools, and data visualization techniques used in modern analytics and business environments."
  },
  {
    "question": "Are Live Projects Included In Training?",
    "answer": "Yes, students work on practical assignments, case studies, dashboards, and real-world analytics projects to gain hands-on industry experience."
  },
  {
    "question": "Can I Access Recorded Sessions Later?",
    "answer": "Yes, recorded sessions and learning resources are provided so students can revise concepts and continue learning at their own pace."
  },
  {
    "question": "What Career Roles Can I Apply For?",
    "answer": "After completing the program, learners can explore opportunities such as Data Analyst, Business Analyst, Reporting Analyst, Dashboard Developer, and Analytics Associate."
  },
  {
    "question": "Do You Provide Certification & Career Support?",
    "answer": "Yes, Netcoder Technology provides certification, project guidance, portfolio support, interview preparation, and career assistance for learners."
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
            <Link className={styles.primary} href={"/contact?course=data-analytics-online"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=data-analytics-online"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
