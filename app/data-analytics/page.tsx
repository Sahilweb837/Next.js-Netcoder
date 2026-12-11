import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Data Analytics Training in Dharamshala, Kangra, H.P | Power BI & SQL Training", description: "Join Netcoder Technology’s Data Analytics Course in Dharamshala, Kangra, H.P and learn Power BI, SQL, Excel, dashboard creation, data visualization, and business analytics with practical training." };

const courseHeading = "Data Analytics Course & Training";
const courseDescription = "Learn industry-focused Data Analytics skills with practical training in Power BI, SQL, Excel, dashboard creation, data visualization, and business reporting. Netcoder Technology helps students and professionals build real-world analytical skills through live projects and hands-on learning.";
const courseImage = "/site-assets/images/DataScience-BusinessAnalytics.png";
const courseImageAlt = "Data Science & Business Analytics";
const courseTopics = [
  {
    "title": "Introduction to Data Analytics",
    "detail": "Understand the basics of data analytics, types of data, data lifecycle, and the role of a data analyst in organizations."
  },
  {
    "title": "Excel for Data Analysis",
    "detail": "Learn how to use Excel for data cleaning, sorting, filtering, pivot tables, and data visualization using charts and graphs."
  },
  {
    "title": "SQL for Data Analysis",
    "detail": "Work with databases using SQL. Learn to write queries, use joins, subqueries, and perform data extraction and manipulation."
  },
  {
    "title": "Python for Data Science",
    "detail": "Learn Python fundamentals and libraries like NumPy and Pandas to perform data analysis, data manipulation, and automation tasks."
  },
  {
    "title": "Data Cleaning & Preprocessing",
    "detail": "Understand how to handle missing values, remove duplicates, and prepare raw data for analysis."
  },
  {
    "title": "Exploratory Data Analysis (EDA)",
    "detail": "Analyze datasets using statistical techniques and visualization tools to discover patterns and trends."
  },
  {
    "title": "Data Visualization",
    "detail": "Create impactful visualizations using tools like Matplotlib, Seaborn, and Power BI to present insights clearly."
  },
  {
    "title": "Introduction to Machine Learning",
    "detail": "Learn basic machine learning concepts and simple models like Linear Regression for predictive analysis."
  },
  {
    "title": "Real-World Projects",
    "detail": "Work on real datasets to apply your skills and build a strong portfolio for job opportunities."
  }
];
const courseFaqs = [
  {
    "question": "What will I learn in this Data Analytics course?",
    "answer": "You will learn Excel, Power BI, SQL, dashboard creation, data visualization, reporting, and practical analytics skills through hands-on projects."
  },
  {
    "question": "Is this course suitable for beginners?",
    "answer": "Yes, the training program is designed for beginners, students, graduates, and professionals interested in analytics and data-driven careers."
  },
  {
    "question": "Which tools are covered in the training?",
    "answer": "The course covers Excel, Power BI, SQL, reporting tools, dashboard development, and data visualization techniques used in industries."
  },
  {
    "question": "Are practical projects included?",
    "answer": "Yes, students work on live assignments, dashboards, case studies, and practical analytics projects for real-world experience."
  },
  {
    "question": "What career opportunities are available after this course?",
    "answer": "Students can explore roles such as Data Analyst, Reporting Analyst, Business Analyst, Dashboard Developer, and Analytics Associate."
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
            <Link className={styles.primary} href={"/contact?course=data-analytics"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=data-analytics"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
