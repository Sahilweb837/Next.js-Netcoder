import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Online Digital Marketing Training Program in India", description: "Join Netcoder Technology’s Online Digital Marketing Course and learn SEO, social media marketing, Google Ads, Meta Ads, content marketing, branding, and performance marketing through live practical training." };

const courseHeading = "Online Digital Marketing Training Program in India";
const courseDescription = "Join Netcoder Technology’s Online Digital Marketing Course and learn SEO, social media marketing, Google Ads, Meta Ads, content marketing, branding, and performance marketing through live practical training.";
const courseImage = "/site-images/development.webp";
const courseImageAlt = "Online Digital Marketing Training Program in India";
const courseTopics = [
  {
    "title": "Course foundations",
    "detail": "Build a clear foundation in Online Digital Marketing  Program in India."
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
    "question": "Who can join Online Digital Marketing course?",
    "answer": "This Online Digital Marketing course is perfect for beginners, students, entrepreneurs, freelancers, and working professionals who want to build a career in digital marketing or grow their business online."
  },
  {
    "question": "Do I need any experience for Digital Marketing training?",
    "answer": "No prior experience is required. We start from basics like SEO, social media marketing, and website fundamentals and move to advanced strategies like Google Ads and performance marketing."
  },
  {
    "question": "What will I learn in Digital Marketing course online?",
    "answer": "You will learn SEO (Search Engine Optimization), Social Media Marketing (SMM), Google Ads (PPC), Email Marketing, Content Marketing, Affiliate Marketing, and Analytics tools like Google Analytics."
  },
  {
    "question": "Is Digital Marketing a good career option?",
    "answer": "Yes, Digital Marketing is one of the fastest-growing career fields. Every business needs online marketing experts to promote products, increase sales, and grow brand visibility."
  },
  {
    "question": "Will I work on real projects during training?",
    "answer": "Yes, you will work on live projects such as SEO campaigns, social media page growth, Google Ads campaigns, and website marketing strategies for real experience."
  },
  {
    "question": "Will I get a certificate after completion?",
    "answer": "Yes, you will receive a completion certificate in Digital Marketing which can help you in job applications, freelancing, and internships."
  },
  {
    "question": "Do you provide internship or job assistance?",
    "answer": "Yes, we provide internship opportunities, resume building support, interview preparation, and job assistance in Digital Marketing roles."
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
            <Link className={styles.primary} href={"/contact?course=digital-marketing-online"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=digital-marketing-online"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
