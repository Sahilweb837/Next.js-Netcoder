import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Online Ethical Hacking Course in India | Netcoder Technology", description: "Join Netcoder Technology’s Online Ethical Hacking Course and learn cyber security, penetration testing, Linux, network security, vulnerability assessment, and ethical hacking through live practical training." };

const courseHeading = "Online Ethical Hacking Course in India | Netcoder Technology";
const courseDescription = "Join Netcoder Technology’s Online Ethical Hacking Course and learn cyber security, penetration testing, Linux, network security, vulnerability assessment, and ethical hacking through live practical training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Ethical Hacking Course in India | Netcoder Technology";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Ethical Hacking  in India | Netcoder Technology."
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
    "question": "Who can join Online Ethical Hacking course?",
    "answer": "This Online Ethical Hacking course is ideal for beginners, students, IT professionals, cybersecurity enthusiasts, and anyone who wants to learn how to protect systems and networks from cyber attacks."
  },
  {
    "question": "Do I need any experience for Ethical Hacking training?",
    "answer": "No prior experience is required. We start with basics like networking, Linux fundamentals, and cybersecurity concepts, then move to advanced ethical hacking and penetration testing techniques."
  },
  {
    "question": "What will I learn in Ethical Hacking course online?",
    "answer": "You will learn network security, penetration testing, vulnerability assessment, web application security, Kali Linux tools, password cracking, and real-world cyber attack prevention techniques."
  },
  {
    "question": "Is Ethical Hacking a good career option?",
    "answer": "Yes, Ethical Hacking is a high-demand career in cybersecurity. Organizations need ethical hackers to secure their systems, prevent data breaches, and protect sensitive information from cyber threats."
  },
  {
    "question": "Will I work on real projects during training?",
    "answer": "Yes, you will work on real-world scenarios such as penetration testing labs, vulnerability scanning, network security analysis, and simulated cyber attack environments for practical experience."
  },
  {
    "question": "Will I get a certificate after completion?",
    "answer": "Yes, you will receive an Ethical Hacking certification after completing the course, which helps in job opportunities, freelancing, and building a strong cybersecurity career."
  },
  {
    "question": "Do you provide internship or job assistance?",
    "answer": "Yes, we provide internship opportunities, resume building, interview preparation, and job assistance for roles like Ethical Hacker, Security Analyst, and Penetration Tester."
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
            <Link className={styles.primary} href={"/contact?course=ethical-hacking-online"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=ethical-hacking-online"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
