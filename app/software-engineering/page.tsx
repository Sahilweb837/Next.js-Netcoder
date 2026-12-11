import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Software Engineering with Python Course in Dharamshala", description: "" };

const courseHeading = "Software Engineering with Python Course in Dharamshala";
const courseDescription = "Python is one of the most popular programming languages used in software development and automation technologies. Netcoder Technology’s Software Engineering with Python Course in Dharamshala is designed for students and aspiring developers who want practical programming and software development skills. Our program is ideal for learners searching for professional Python Training in Himachal Pradesh with practical coding experience and live project exposure. The training covers Python Programming, Software Development Concepts, Database Management, Automation, APIs, Object-Oriented Programming, Web Technologies, and Real-World Python Projects through practical assignments and project-based learning. Students gain hands-on experience with modern development tools and software engineering workflows used in the IT industry. Through practical coding and industry-focused mentorship, learners understand how software applications are developed and automated using Python technologies. Netcoder Technology’s Software Engineering with Python Training in Himachal Pradesh helps students build coding confidence and career-ready skills for opportunities in software development, backend programming, automation, and modern IT industries.";
const courseImage = "/site-assets/images/software-engineering.png";
const courseImageAlt = "Software Engineering with Python";
const courseTopics = [
  {
    "title": "Diving into Python",
    "detail": "Advanced programming paradigms including functional programming and object-oriented concepts are covered in this Python course. Topics covered include generators for memory optimization and hashmaps for effective data storage. Students acquire the ability to create reliable Python applications.."
  },
  {
    "title": "Data Structures and Algorithms",
    "detail": "This course covers advanced topics in data structures and algorithms after going over basic concepts. After covering basic ideas like linked lists and arrays, participants move on to more difficult subjects like dynamic programming, graph algorithms, and string algorithms."
  },
  {
    "title": "DBMS using SQL with SSMS",
    "detail": "Using SQL and SQL Server Management Studio (SSMS), this course offers a thorough introduction to Database Management Systems (DBMS). Fundamental ideas including database design, SQL syntax, and data manipulation are taught to participants. Optimization methods and database administration duties are examples of advanced topics."
  },
  {
    "title": "System Design",
    "detail": "This course on system design provides an in-depth examination of creating reliable and scalable software systems. Essential concepts like fault tolerance, availability, and scalability are taught to participants. Topics covered include caching techniques, data storage options, and distributed system design."
  },
  {
    "title": "Operating Systems",
    "detail": "Basic operating system concepts, such as file systems, concurrency control, memory allocation, and process management, are covered in this course. Participants investigate I/O operations, virtual memory, scheduling algorithms, and OS architectures. Students receive practical experience in system-level programming through assignments, which equips them for careers in system administration and software development."
  },
  {
    "title": "Learn Mathematics by Coding in Python",
    "detail": "This course offers a hands-on approach to learning mathematical concepts by fusing Python coding principles with mathematics. Through coding exercises and projects, participants learn about subjects like algebra, calculus, statistics, and linear algebra."
  }
];
const courseFaqs = [
  {
    "question": "Why Is Python Popular In Software Development?",
    "answer": "Python is widely used because it is easy to learn, powerful, flexible, and useful for software development, automation, web applications, AI, and data technologies."
  },
  {
    "question": "Will I Learn Practical Python Programming In This Course?",
    "answer": "Yes, students work on practical coding assignments, Python projects, automation tasks, and real-world software development exercises for hands-on experience."
  },
  {
    "question": "Which Concepts & Technologies Are Covered In Training?",
    "answer": "The course includes Python programming, software development concepts, databases, automation, APIs, object-oriented programming, and application development techniques."
  },
  {
    "question": "Is This Course Suitable For Beginners In Programming?",
    "answer": "Absolutely. The training starts from Python fundamentals and gradually moves towards practical software engineering and application development concepts."
  },
  {
    "question": "What Career Opportunities Are Available After Learning Python?",
    "answer": "After completing this program, learners can explore opportunities in Python Development, Software Engineering, Automation, Backend Development, Application Development, and modern IT industries."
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
            <Link className={styles.primary} href={"/contact?course=software-engineering"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=software-engineering"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
