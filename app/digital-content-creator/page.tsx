import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Digital Content Creator Course in Dharamshala | Netcoder Technology", description: "" };

const courseHeading = "Digital Content Creator Course in Dharamshala | Netcoder Technology";
const courseDescription = "Digital content creation has become one of the fastest-growing career opportunities in today’s social media and digital marketing industry. Netcoder Technology’s Digital Content Creator course is designed to help students, influencers, freelancers, entrepreneurs, and creative learners develop professional content production and visual storytelling skills. The training program covers video editing, reels creation, social media content strategy, graphic content design, branding, storytelling, YouTube content production, photography basics, and digital media tools through practical assignments and real-world projects. Students gain hands-on experience creating engaging digital content for modern online platforms. With project-based learning, expert mentorship, and practical creative training, this program helps learners build industry-ready skills for careers in content creation, social media marketing, digital branding, video production, and online media industries across Dharamshala, Himachal Pradesh, and beyond.";
const courseImage = "/site-assets/images/digital-content creator.png";
const courseImageAlt = "Digital Content Creator";
const courseTopics = [
  {
    "title": "Introduction to Digital Content Creation",
    "detail": "The course examines various forms of digital content, with a focus on podcasts, infographics, videos, and blogs, highlighting their importance in communication and marketing. It discusses how to use digital platforms to improve content strategy and engage audiences in an efficient manner."
  },
  {
    "title": "Content Strategy and Planning",
    "detail": "In order to effectively tailor content, the course covers audience analysis and persona development. It covers editorial calendar-based content planning, the fundamentals of SEO to increase visibility, and an overview of analytics to monitor results and improve content strategies."
  },
  {
    "title": "Writing for Digital Media",
    "detail": "Writing interesting blogs and articles, creating attention-grabbing headlines, and becoming proficient in copywriting are the main objectives of the course. In order to produce engaging content that connects with readers and increases audience engagement, it also covers the fundamentals of storytelling."
  },
  {
    "title": "Visual Content Creation",
    "detail": "In order to create graphics for blogs, websites, and social media, the course covers fundamental graphic design concepts and provides access to Canva, Adobe Photoshop, and Illustrator. Along with teaching students how to use Adobe Lightroom and other tools to enhance images for effective content creation, it also covers the fundamentals of photography and photo editing."
  },
  {
    "title": "Video Production and Editing",
    "detail": "The foundations of video production are covered in the course, including lighting, sound, and shooting methods. Students gain knowledge of using Adobe Premiere Pro and DaVinci Resolve for video editing, as well as how to make interesting short films for social media and marketing."
  },
  {
    "title": "Advanced Graphic Design",
    "detail": "The course explores the use of sophisticated Adobe tool techniques to create infographics, logos, and branding elements. Students gain knowledge on how to create visually coherent content that improves overall visual communication and preserves brand consistency across multiple platforms."
  },
  {
    "title": "Advanced Video Production",
    "detail": "With the use of sophisticated editing methods and special effects, the course focuses on producing short films, instructional videos, and promotional videos. Additionally, students study how to effectively engage viewers with video content by enhancing it with animations and motion graphics."
  },
  {
    "title": "Podcasting and Audio Content",
    "detail": "The fundamentals of podcasting are covered in the course, including how to record and edit audio with programs like Adobe Audition and Audacity. Students acquire the skills necessary to efficiently reach and interact with their target audience by distributing and promoting podcasts."
  },
  {
    "title": "Digital Marketing Strategies",
    "detail": "The course examines various channels for distributing content, including blogs, email marketing, and social media. In order to maximize marketing strategies and effectively reach target audiences, it covers advanced SEO techniques, the fundamentals of paid advertising, and methods for analyzing and reporting on content performance."
  },
  {
    "title": "Building an Online Presence",
    "detail": "For content creators, the course places a strong emphasis on personal branding, which includes creating a website and social media profiles that serve as a professional portfolio. In order to create relationships and improve career opportunities, it also covers techniques for networking and working together online."
  },
  {
    "title": "Capstone Project",
    "detail": "During a simulated or real-world project, students in the course will apply their comprehensive planning and execution skills. In order to demonstrate their preparedness for the industry, they gather a professional portfolio to highlight their work and present and defend their projects."
  }
];
const courseFaqs = [
  {
    "question": "Is This Content Creation Course Suitable For Beginners In Dharamshala?",
    "answer": "Yes, this program is designed for beginners, students, influencers, freelancers, and creative learners in Dharamshala and Himachal Pradesh who want to build professional digital content creation skills."
  },
  {
    "question": "Will I Learn Reels & Social Media Content Creation?",
    "answer": "Yes, students learn reels editing, short-form video creation, storytelling, branding, and social media content production for modern digital platforms."
  },
  {
    "question": "Which Editing Software & Creative Tools Are Covered?",
    "answer": "The training includes practical exposure to video editing, graphic design, branding, and digital content production tools used in today’s creator industry."
  },
  {
    "question": "Is This Course Helpful For YouTube & Instagram Creators?",
    "answer": "Absolutely. The program is highly useful for aspiring YouTubers, Instagram creators, vloggers, influencers, and personal brand creators."
  },
  {
    "question": "Does Netcoder Provide Portfolio & Career Guidance?",
    "answer": "Yes, Netcoder Technology provides portfolio development support, project mentorship, and career guidance to help learners build opportunities in digital media and content creation."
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
            <Link className={styles.primary} href={"/contact?course=digital-content-creator"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=digital-content-creator"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
