import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Animation Course in Dharamshala, Kangra H.P. | Netcoder Technology – Animation Training Institute", description: "" };

const courseHeading = "Diploma in 2D & 3D Animation in Dharamshala";
const courseDescription = "Build creative and professional animation skills with Netcoder Technology’s industry-focused Animation Course in Dharamshala. Learn character design, sketching, 2D & 3D animation, motion graphics, rigging, texturing, and rendering using tools like Adobe Animate, Maya, Blender, and After Effects. With practical projects, portfolio development, and expert mentorship, this course helps students prepare for careers in animation, multimedia, gaming, VFX, and digital content creation.";
const courseImage = "/site-assets/images/2d3d-animation.png";
const courseImageAlt = "2D / 3D Animation";
const courseTopics = [
  {
    "title": "Introduction to Animation",
    "detail": "Learn the history and principles of animation, including the 12 principles of motion. Explore animation techniques such as 2D, 3D, stop-motion, and motion graphics. Get an overview of the animation pipeline followed in leading animation training institutes worldwide."
  },
  {
    "title": "Sketching and Character Design",
    "detail": "Master the fundamentals of sketching, perspective, proportions, and anatomy. Learn character design and animation sketching used in professional studios. This module helps you build a strong base for careers in animation and VFX."
  },
  {
    "title": "2D Animation Fundamentals",
    "detail": "Understand the basics of 2D animation with tools like Adobe Animate and Toon Boom Harmony. Practice lip-syncing, keyframe animation, and storytelling to bring characters to life. Perfect for those looking for animation classes in Dharamshala."
  },
  {
    "title": "Motion Graphics & Compositing",
    "detail": "Create engaging explainer videos, logo animations, and motion graphics using Adobe After Effects. Learn compositing techniques to merge elements seamlessly – a must-have skill for students exploring VFX courses in Himachal Pradesh."
  },
  {
    "title": "3D Modeling & Texturing",
    "detail": "Gain hands-on training in Autodesk Maya and Blender. Learn polygon modeling, UV mapping, and texturing for creating detailed 3D characters and environments. Includes basics of sculpting for those interested in 3D design courses."
  },
  {
    "title": "Rigging & 3D Animation",
    "detail": "Develop skills in rigging, skinning, and facial rigging. Animate walk cycles, body mechanics, and advanced character movements. This section builds strong foundations for a career in 3D animation and character animation courses."
  },
  {
    "title": "Lighting, Rendering & VFX",
    "detail": "Learn 3D lighting, materials, and rendeLearn 3D lighting, materials, and rendering techniques with engines like Arnold and Cycles. Introduction to VFX elements including particles, dynamics, and chroma keying to add cinematic effects. Suitable for students seeking animation & VFX training in Dharamshala.ring techniques with engines like Arnold and Cycles. Introduction to VFX elements including particles, dynamics, and chroma keying to add cinematic effects. Suitable for students seeking animation & VFX training in Dharamshala."
  },
  {
    "title": "Video Editing for Animators",
    "detail": "Students are introduced to professional editing software such as Adobe Premiere Pro. The focus will be on sequencing animated shots, adding transitions and titles, and preparing the final cut for delivery."
  },
  {
    "title": "Sound Design and Audio Syncing",
    "detail": "This module teaches the fundamentals of sound design, including background music, voiceovers, and sound effects. Students will learn how to sync dialogues with lip movement and enhance the storytelling impact of their animations."
  },
  {
    "title": "Final Project & Portfolio Development",
    "detail": "Work on a capstone project such as a short animated film. Build a professional demo reel showcasing 2D and 3D animation, modeling, and compositing. Netcoder Technology also guides you with animation portfolio development and career placement support."
  }
];
const courseFaqs = [
  {
    "question": "What will I learn in this Animation course?",
    "answer": "You will learn 2D & 3D animation, character design, storyboarding, motion graphics, rigging, texturing, rendering, and VFX fundamentals using industry-standard tools like Maya, Blender, Adobe Animate, and After Effects."
  },
  {
    "question": "Who can join this Animation course in Dharamshala?",
    "answer": "This course is suitable for students, beginners, creative learners, and aspiring animators who want to build a career in animation, multimedia, gaming, or digital content creation."
  },
  {
    "question": "Does the course include practical projects?",
    "answer": "YYes, the training includes live assignments, animation projects, and portfolio development to help students gain practical industry experience and creative confidence."
  },
  {
    "question": "What career opportunities are available after this course?",
    "answer": "After completing the course, students can explore careers in animation studios, gaming companies, multimedia agencies, VFX production, advertising, filmmaking, and digital media industries."
  },
  {
    "question": "Does Netcoder provide placement support for Animation students?",
    "answer": "Yes, Netcoder Technology provides career guidance, portfolio support, internship assistance, and placement support to help students prepare for professional opportunities in the animation and multimedia industry."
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
            <Link className={styles.primary} href={"/contact?course=animation"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=animation"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
