import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Online Data Science & AI Course | Live Classes | Netcoder", description: "Join Netcoder Technology’s Online Data Science, Machine Learning & AI Course and learn Python, AI, machine learning, Power BI, SQL, and analytics through live practical training and real-world projects." };

const courseHeading = "Online Data Science & AI Course | Live Classes | Netcoder";
const courseDescription = "Join Netcoder Technology’s Online Data Science, Machine Learning & AI Course and learn Python, AI, machine learning, Power BI, SQL, and analytics through live practical training and real-world projects.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Data Science & AI Course | Live Classes | Netcoder";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Data Science & AI  | Live Classes | Netcoder."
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
    "question": "Who can join Data Science & AI course?",
    "answer": "This course is ideal for beginners, graduates, and working professionals who want to build a career in Data Science, Artificial Intelligence, and Machine Learning."
  },
  {
    "question": "Do I need a strong math or coding background?",
    "answer": "No, you don’t need advanced math or coding knowledge. We start from basics and gradually cover Python, statistics, and machine learning concepts in a simple way."
  },
  {
    "question": "What technologies will I learn?",
    "answer": "You will learn Python, NumPy, Pandas, Matplotlib, Machine Learning, Deep Learning, AI models, and tools like Jupyter Notebook and Scikit-learn."
  },
  {
    "question": "Will I work on real-world data projects?",
    "answer": "Yes, you will work on real datasets like sales prediction, fraud detection, recommendation systems, and AI-based classification projects."
  },
  {
    "question": "Will I get a certificate after completion?",
    "answer": "Yes, you will receive a recognized certificate after completing the course, which helps in job applications and internships."
  },
  {
    "question": "Is there internship or placement support?",
    "answer": "Yes, we provide internship opportunities, project-based learning, resume building, and placement assistance for eligible students."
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
            <Link className={styles.primary} href={"/contact?course=data-science-online"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=data-science-online"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
