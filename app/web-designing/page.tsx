import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Web Designing Course in Dharamshala | Web Design Training", description: "" };

const courseHeading = "Web Designing Course in Dharamshala | Web Design Training";
const courseDescription = "A professionally designed website is one of the most important parts of any modern business or digital brand. Netcoder Technology’s Web Designing Course in Dharamshala is designed for students, creative learners, freelancers, and beginners who want to learn how visually attractive and responsive websites are created for real businesses and users. This practical training program focuses on both creativity and technical implementation. Students learn how websites are structured, styled, optimized for mobile devices, and designed for better user experience. The course covers HTML, CSS, Responsive Web Design, Bootstrap, Website Layout Design, User Interface Concepts, Landing Page Design, Mobile-Friendly Design, and Modern Frontend Design Techniques through live practical projects and website creation exercises. Unlike theory-based learning, our training focuses heavily on practical website designing workflows used in today’s web industry. Students work on real website layouts, portfolio pages, responsive business websites, and creative design projects that help improve both design thinking and frontend implementation skills. For learners searching for a professional Web Designing Institute in Dharamshala or practical Web Design Training in Himachal Pradesh, this course provides industry-oriented learning with creative exposure and hands-on experience. Netcoder Technology helps students build strong design fundamentals, visual creativity, responsive design understanding, and career-ready skills for opportunities in web designing, UI design, frontend development support, freelancing, and digital creative industries.";
const courseImage = "/site-assets/images/web-designing.png";
const courseImageAlt = "Web Designing";
const courseTopics = [
  {
    "title": "Introduction to Web Design",
    "detail": "Students are introduced to web design during the first week of class, where they learn the basics of HTML, CSS, and JavaScript as well as an overview of how the web functions. The second week dives into the fundamentals of effective web design, going over important subjects like typography and color theory and assisting students with website planning and wireframing."
  },
  {
    "title": "HTML and CSS",
    "detail": "Weeks three through five concentrate on the fundamentals of HTML and CSS, including HTML syntax, structure, and the creation of different elements such as lists, tables, forms, links, and images. After that, students study CSS selectors, syntax, and styling methods like Grid Layout and Flexbox. Semantic HTML, sophisticated CSS properties, and media queries for responsive web design are examples of advanced topics."
  },
  {
    "title": "JavaScript Basics",
    "detail": "JavaScript basics, such as syntax, variables, data types, functions, and events, are covered in weeks six through eight. After that, they study DOM manipulation, picking and adjusting elements as well as managing events. Advanced topics include an introduction to APIs and AJAX, asynchronous JavaScript with Promises and Async/Await, and features of ES6+."
  },
  {
    "title": "Web Design Tools and Techniques",
    "detail": "In weeks nine and ten, the emphasis is on using design systems and UI kits, as well as design tools like Adobe XD and Figma to create mockups and prototypes. After that, students investigate web design frameworks like Tailwind CSS and Bootstrap to learn how to create and modify responsive layouts for original designs."
  },
  {
    "title": "Project and Portfolio Development",
    "detail": "Students organize, plan, and carry out a web design project in weeks eleven and twelve, with an emphasis on testing and debugging. They then get ready for job interviews and freelance opportunities by putting together an online portfolio to display their work."
  },
  {
    "title": "Advanced Web Design Topics",
    "detail": "Advanced topics like CSS animations, JavaScript interactive element creation, and using animation libraries like GSAP are covered in weeks thirteen and fourteen. Additionally, the fundamentals of SEO, creating accessible websites, and utilizing accessibility testing tools are taught to students."
  }
];
const courseFaqs = [
  {
    "question": "Is Web Designing Only About Making Websites Look Attractive?",
    "answer": "No. Modern web designing also focuses on user experience, responsive layouts, readability, mobile optimization, and easy website navigation along with visual appearance."
  },
  {
    "question": "Will I Create Real Websites During The Training?",
    "answer": "Yes. Students work on responsive business websites, landing pages, portfolio websites, and creative frontend projects for practical experience."
  },
  {
    "question": "Do I Need Coding Knowledge Before Joining This Course?",
    "answer": "No prior coding experience is required. The course starts from fundamentals and gradually moves toward practical responsive website designing concepts."
  },
  {
    "question": "Why Is Responsive Design Important Today?",
    "answer": "Most users browse websites on mobile devices, so responsive design helps websites work properly across mobiles, tablets, and desktops for a better user experience."
  },
  {
    "question": "What Can I Do After Completing A Web Designing Course?",
    "answer": "After completing the training, learners can explore opportunities in Web Designing, Frontend Design Support, UI Design, Freelancing, Website Creation, and Digital Creative Services."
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
            <Link className={styles.primary} href={"/contact?course=web-designing"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=web-designing"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
