import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "MERN & Full Stack Development Training in Dharamshala, Kangra, H.P. | Netcoder Technology", description: "" };

const courseHeading = "MERN & Full Stack Development Training in Dharamshala, Kangra, H.P. | Netcoder Technology";
const courseDescription = "Full Stack Web Development has become one of the most in-demand career skills in today’s software and technology industry. Netcoder Technology’s Full Stack Web Development course in Dharamshala is designed to help students, aspiring developers, and IT learners build practical frontend and backend development skills required for modern web applications. The training program covers HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, APIs, responsive design, Git & GitHub, and database management through practical assignments and real-world development projects. Students gain hands-on experience building dynamic websites and full-stack web applications using industry-standard technologies. With project-based learning, coding practice, and expert mentorship, this program helps learners build industry-ready skills for careers in web development, software engineering, frontend development, backend development, and MERN Stack development across Dharamshala, Himachal Pradesh, and beyond.";
const courseImage = "/site-assets/images/full-stact-development.png";
const courseImageAlt = "Full Stack Develoment";
const courseTopics = [
  {
    "title": "Introduction to Web Development",
    "detail": "Students who take Introduction to Web Development are introduced to HTML, CSS, and client-server architecture. They get hands-on experience creating static web pages and learn about the data flow between clients and servers. This introductory session lays the groundwork for a more thorough examination of web development concepts and procedures.."
  },
  {
    "title": "Front-End Development",
    "detail": "Front-End Development introduces students to JavaScript for dynamic webpage functionalities and DOM manipulation. They explore responsive design principles for seamless user experiences across devices and harness CSS frameworks like Bootstrap for efficient styling and layout creation."
  },
  {
    "title": "Advanced Front-End Development",
    "detail": "JavaScript frameworks such as React.js and Vue.js, which emphasize component-based architecture for scalable applications, are introduced in Advanced Front-End Development. Students learn how to handle data effectively in intricate web interfaces by delving into state management with Redux or Vuex. This session offers learners with crucial tools and concepts for advanced front-end development."
  },
  {
    "title": "Back-End Development Basics",
    "detail": "Node.js and Express.js are introduced in Back-End Development Basics as tools for developing server-side applications and creating RESTful APIs. By efficiently managing HTTP requests and responses, students lay the groundwork for future back-end development of online applications."
  },
  {
    "title": "Database Management",
    "detail": "Students learn about SQL and NoSQL databases through Database Management, with a focus on MongoDB's scalability and flexibility. They become proficient in Mongoose CRUD operations, which streamline data administration and interaction in MongoDB databases. This curriculum gives students the fundamental database skills they need to construct reliable back-end systems for web applications."
  },
  {
    "title": "Authentication and Authorization",
    "detail": "Role-based access control, user authentication implementation, and security best practices are all included in authentication and authorization. Pupils gain knowledge about user access management, web application security, and effective vulnerability mitigation. For online applications to guarantee the security and integrity of data, this module is essential."
  },
  {
    "title": "Deployment and DevOps",
    "detail": "Git version control, AWS and Heroku deployment methodologies, and CI/CD pipelines for software delivery automation are all included in the deployment and DevOps domain. Students gain knowledge about how to guarantee continuous integration and deployment of web applications, work together productively with version control, and expedite application deployment. Learning the deployment and DevOps techniques that are critical to contemporary web development workflows requires completion of this lesson."
  },
  {
    "title": "Advanced Topics",
    "detail": "Advanced Topics explores testing, debugging, and optimizing performance in web development, alongside implementing websockets for real-time communication. Students master techniques to ensure code reliability, enhance application speed, and enable dynamic interactions, crucial for advanced web development projects."
  },
  {
    "title": "Project Work (Personal Budget Tracker)",
    "detail": "Create a budget tracking tool where users can input their income and expenses and track their spending over time. Include features like categorizing expenses, setting budget limits, and generating reports."
  }
];
const courseFaqs = [
  {
    "question": "Will I Build Real Websites During This Full Stack Course?",
    "answer": "Yes, students work on responsive websites, dynamic web applications, APIs, and full-stack development projects for practical coding experience."
  },
  {
    "question": "Which Technologies Are Covered In This Training Program?",
    "answer": "The course covers HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, APIs, Git & GitHub, and responsive web development concepts."
  },
  {
    "question": "Is This Course Suitable For Beginners Interested In Web Development?",
    "answer": "Absolutely. The program is designed for beginners, students, and aspiring developers who want to learn modern frontend and backend web technologies from scratch."
  },
  {
    "question": "Can This Course Help Me Start Freelancing Or Web Projects?",
    "answer": "Yes, learners develop practical development and project-building skills useful for freelancing, startup projects, portfolio development, and client-based web solutions."
  },
  {
    "question": "What Makes Netcoder’s Full Stack Training Different In Dharamshala?",
    "answer": "Netcoder Technology focuses on practical coding, real-world projects, MERN Stack technologies, mentorship, and industry-oriented development skills to help learners become job-ready developers."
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
            <Link className={styles.primary} href={"/contact?course=fullstack-web-development"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=fullstack-web-development"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
