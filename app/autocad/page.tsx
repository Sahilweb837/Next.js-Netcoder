import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./autocad.module.css";

const courseTitle = "AutoCAD Course in Dharamshala, Kangra, H.P | CAD Training at Netcoder Technology";

export const metadata: Metadata = {
  title: courseTitle,
  description:
    "Join Netcoder Technology’s AutoCAD Course in Dharamshala and learn 2D drafting, 3D modeling, CAD design, rendering, and technical drawing with practical training and real-world projects.",
  alternates: { canonical: "/autocad" },
};

const courseTopics = [
  { title: "Getting started with AutoCAD", detail: "Set up a drawing, explore the workspace, and learn how to navigate the tools." },
  { title: "Drawing and editing commands", detail: "Create and refine geometry with line, circle, rectangle, move, copy, rotate, trim, and related commands." },
  { title: "Your first drawing project", detail: "Set units and scale, draw a simple plan, then edit and refine the result." },
  { title: "Precision drafting", detail: "Use coordinates, dimensions, angles, and object snaps to place geometry accurately." },
  { title: "Changing a drawing", detail: "Revise existing objects and adjust their position, scale, shape, and properties." },
  { title: "Working with layers", detail: "Group drawing elements so visibility, organization, and editing stay manageable." },
  { title: "Advanced object types", detail: "Work with polylines, splines, blocks, and hatches in more detailed drawings." },
  { title: "Reading drawing information", detail: "Inspect object properties, measurements, and relationships in a drawing." },
  { title: "Advanced editing", detail: "Use array, mirror, offset, fillet, chamfer, join, and other editing tools." },
  { title: "Inserting blocks", detail: "Reuse grouped objects and place them at the required scale and position." },
  { title: "Setting up a layout", detail: "Prepare a sheet layout and organize drawing views for presentation." },
  { title: "Adding text and annotations", detail: "Label drawings with clear notes and supporting information." },
  { title: "Planning a drawing", detail: "Break a design into clear layers, views, and drafting steps before detailing it." },
  { title: "Applying hatches", detail: "Use hatch patterns to distinguish materials and areas in a plan." },
  { title: "Elevation drawings", detail: "Represent a design from a vertical view with consistent dimensions and details." },
  { title: "Isometric views", detail: "Create a three-dimensional view that communicates the shape of an object." },
  { title: "Printing and plotting", detail: "Check scale, sheet setup, line weights, and output before sharing a drawing." },
  { title: "Introduction to 3D", detail: "Explore the 3D workspace and build on drafting fundamentals with basic models." },
];

const outcomes = [
  "Create and edit accurate 2D technical drawings",
  "Organize drawing details with layers, blocks, and annotations",
  "Prepare plans, elevations, and isometric views",
  "Set up layouts and plot drawings for review",
];

const faqs = [
  {
    question: "What will I learn in the AutoCAD course?",
    answer:
      "You will study 2D drafting, drawing and editing tools, layers, blocks, dimensions, layouts, plotting, and introductory 3D modeling through guided practice.",
  },
  {
    question: "Who can join this AutoCAD training program?",
    answer:
      "The course is suitable for students and learners interested in technical drawing, including people exploring architecture, civil engineering, mechanical design, and interior design.",
  },
  {
    question: "Is practical work included?",
    answer:
      "Yes. The course uses drawing exercises and projects to help you practise the tools and apply them to design tasks.",
  },
  {
    question: "What can I do after learning AutoCAD?",
    answer:
      "AutoCAD skills can support work involving drafting and design in architecture, construction, civil and mechanical engineering, and interior design. Specific roles depend on your wider education and experience.",
  },
  {
    question: "How can I ask about schedule and fees?",
    answer:
      "Use the contact link on this page to ask Netcoder Technology about current batches, schedule, fees, and course details.",
  },
];

export default function AutoCadPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="autocad-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Design &amp; technical drafting</p>
          <h1 id="autocad-title">Build practical <span>AutoCAD</span> drafting skills</h1>
          <p className={styles.lead}>
            Learn to create accurate 2D drawings, organize design details, prepare layouts, and explore 3D modeling with guided practice in Dharamshala.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryButton} href="/contact?course=autocad">Ask about the course</Link>
            <a className={styles.secondaryButton} href="#course-outline">View course outline</a>
          </div>
          <p className={styles.location}>Netcoder Technology · Dharamshala, Kangra, Himachal Pradesh</p>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/site-assets/images/auto-cad.png"
            alt="AutoCAD course at Netcoder Technology"
            width={640}
            height={480}
            preload
            sizes="(max-width: 760px) 100vw, 48vw"
          />
          <div className={styles.imageCaption}><span>CAD practice</span><strong>From drafting basics to plotted drawings</strong></div>
        </div>
      </section>

      <section className={styles.intro} aria-labelledby="course-intro-title">
        <div>
          <p className={styles.eyebrow}>The course</p>
          <h2 id="course-intro-title">Learn the tools behind clear technical drawings</h2>
        </div>
        <p>
          This practical AutoCAD course introduces the drafting workflow step by step. Start with the interface and drawing commands, then build confidence with precision, layers, annotations, layouts, and introductory 3D work. Exercises connect each tool to the kind of plans and technical drawings used across design and engineering fields.
        </p>
      </section>

      <section className={styles.outcomes} aria-labelledby="outcomes-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>What you will practise</p>
          <h2 id="outcomes-title">Useful skills for your next drawing</h2>
        </div>
        <ul className={styles.outcomeGrid}>
          {outcomes.map((outcome) => <li key={outcome}><span aria-hidden="true">✓</span>{outcome}</li>)}
        </ul>
      </section>

      <section className={styles.curriculum} id="course-outline" aria-labelledby="outline-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Course outline</p>
          <h2 id="outline-title">A guided path through AutoCAD</h2>
          <p>Move from core commands to organized drawings, presentation, and 3D foundations.</p>
        </div>
        <ol className={styles.topicGrid}>
          {courseTopics.map((topic, index) => (
            <li className={styles.topic} key={topic.title}>
              <span className={styles.topicNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{topic.title}</h3><p>{topic.detail}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.audience} aria-labelledby="audience-title">
        <div>
          <p className={styles.eyebrow}>Who can join</p>
          <h2 id="audience-title">For curious makers and future designers</h2>
          <p>
            This course is a fit for students, engineers, architects, interior designers, and mechanical design learners who want a structured introduction to computer-aided drafting. You can contact the team to check the current prerequisites and batch options.
          </p>
        </div>
        <div className={styles.audienceTags} aria-label="Fields that use technical drafting">
          <span>Architecture</span><span>Civil design</span><span>Mechanical design</span><span>Interior design</span><span>Technical drafting</span>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 id="faq-title">Frequently asked questions</h2>
        </div>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <details className={styles.faqItem} key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="contact-title">
        <div><p className={styles.eyebrow}>Take the next step</p><h2 id="contact-title">Want to learn more about the AutoCAD batch?</h2><p>Ask the Netcoder team about the current schedule, fees, and course details.</p></div>
        <Link className={styles.ctaButton} href="/contact?course=autocad">Contact Netcoder</Link>
      </section>
    </main>
  );
}
