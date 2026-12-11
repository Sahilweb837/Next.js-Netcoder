import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Industrial Training & Internship in Dharamshala | Netcoder Technology", description: "Join Netcoder Technology’s Industrial Training & Internship program in Dharamshala for BCA, MCA, B.Tech, Polytechnic, MBA, and IT students with live projects and practical training." };

const courseHeading = "Industrial Training & Internship in Dharamshala | Netcoder Technology";
const courseDescription = "Join Netcoder Technology’s Industrial Training & Internship program in Dharamshala for BCA, MCA, B.Tech, Polytechnic, MBA, and IT students with live projects and practical training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Industrial Training & Internship in Dharamshala | Netcoder Technology";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Industrial  & Internship in Dharamshala | Netcoder Technology."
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
    "question": "Which Students Can Join This Industrial Training Program?",
    "answer": "This program is designed for BCA, BBA, MCA, MBA, B.Tech, M.Tech, BE, and Polytechnic students who need practical industrial training and internship experience during their academic programs."
  },
  {
    "question": "Do You Provide 4 Weeks, 6 Weeks & 6 Months Internship Programs?",
    "answer": "Yes, Netcoder Technology provides flexible industrial training and internship durations including 4 weeks, 6 weeks, and 6 months programs according to university and college requirements."
  },
  {
    "question": "Will Students Work On Live Industry Projects During Training?",
    "answer": "Yes, students gain practical exposure through live projects, real-world assignments, and hands-on technical tasks related to modern IT and digital technologies."
  },
  {
    "question": "Which Technologies & Domains Are Covered In The Internship?",
    "answer": "The program includes practical training in Full Stack Development, Digital Marketing, Cyber Security, Data Analytics, Graphic & Web Designing, Python technologies, UI/UX Design, and more."
  },
  {
    "question": "Why Is Industrial Training Important For IT & Technical Students?",
    "answer": "Industrial training helps students improve practical skills, project experience, technical confidence, and industry understanding, making them more prepared for jobs, freelancing, and future career opportunities."
  },
  {
    "question": "Will I receive a certificate after internship?",
    "answer": "Yes, upon successful completion of the internship, you will receive an industry-recognized certificate along with project experience to showcase in your portfolio."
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
            <Link className={styles.primary} href={"/contact?course=industrial-training"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=industrial-training"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
