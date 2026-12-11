import Image from "next/image";
import Link from "next/link";
import styles from "@/app/course-landing.module.css";

export const metadata = { title: "Algorithms & Data Structures in Python Course in Dharamshala", description: "" };

const courseHeading = "Algorithms & Data Structures in Python Course in Dharamshala";
const courseDescription = "Algorithms and Data Structures are the foundation of modern software development and technical problem-solving. Netcoder Technology’s Algorithms & Data Structures in Python course is designed to help students and aspiring developers build strong programming logic, coding efficiency, and analytical thinking skills. The training program covers Python fundamentals, arrays, linked lists, stacks, queues, trees, sorting algorithms, searching techniques, recursion, problem-solving strategies, and coding optimization through practical assignments and live coding practice. Students gain hands-on experience solving real coding challenges and implementing efficient algorithms. With expert mentorship, project-based learning, and practical coding exercises, this program helps learners prepare for software development, technical interviews, competitive programming, and advanced programming careers.";
const courseImage = "/site-assets/images/Data-Structures.png";
const courseImageAlt = "Algorithm & Data Structures In Python";
const courseTopics = [
  {
    "title": "Basic Data Structures",
    "detail": "Focuses on essential data structures such as arrays, linked lists, stacks, queues, and hash tables, including their operations, advantages, and limitations."
  },
  {
    "title": "Basic Algorithms",
    "detail": "Covers foundational algorithms including searching, sorting, and basic graph algorithms like BFS and DFS, with an emphasis on analysis of time and space complexity."
  },
  {
    "title": "Advanced Data Structures",
    "detail": "Explores more complex data structures such as trees (binary trees, AVL trees, B-trees), heaps, priority queues, and advanced hash structures like hashmaps and hash sets."
  },
  {
    "title": "Advanced Algorithms",
    "detail": "Delves into advanced algorithms such as dynamic programming, greedy algorithms, graph algorithms (Dijkstra's, Prim's, etc.), and advanced sorting algorithms (merge sort, quick sort)."
  },
  {
    "title": "String Algorithms",
    "detail": "Focuses on algorithms for string manipulation, pattern matching (KMP, Rabin-Karp), and string processing techniques."
  },
  {
    "title": "Algorithm Design Techniques",
    "detail": "Covers algorithm design paradigms including divide and conquer, backtracking, greedy method, and dynamic programming, with real-world applications."
  },
  {
    "title": "Advanced Topics in Algorithms",
    "detail": "Explores topics like approximation algorithms, randomized algorithms, and optimization techniques, including NP-hard and NP-complete problems."
  },
  {
    "title": "Advanced Data Structures and Their Applications",
    "detail": "Covers advanced data structures such as segment trees, Fenwick trees, disjoint-set (union-find), and their applications in solving complex problems efficiently.."
  },
  {
    "title": "Graph Algorithms and Applications",
    "detail": "Focuses on advanced graph algorithms including network flow algorithms, graph traversal algorithms (DFS, BFS), and their applications in various domains."
  },
  {
    "title": "Advanced Topics in Data Structures",
    "detail": "Explores topics like persistent data structures, spatial data structures (quad trees, kd-trees), and data structures for specialized applications (like union-find for disjoint-set operations)."
  },
  {
    "title": "Emerging Trends and Applications",
    "detail": "Examines emerging trends such as algorithms for big data, parallel and distributed algorithms, and their applications in modern computing environments."
  }
];
const courseFaqs = [
  {
    "question": "What will I learn in this DSA with Python course?",
    "answer": "You will learn Python programming, arrays, linked lists, stacks, queues, trees, sorting algorithms, searching techniques, and coding problem-solving concepts."
  },
  {
    "question": "Is this course suitable for beginners?",
    "answer": "Yes, the training program is suitable for beginners, students, and aspiring developers who want to build strong programming and logical thinking skills."
  },
  {
    "question": "Are practical coding sessions included?",
    "answer": "Yes. Yes, students work on live coding exercises, problem-solving tasks, and practical programming assignments for hands-on learning experience."
  },
  {
    "question": "How does this course help in technical interviews?",
    "answer": "The course strengthens problem-solving, algorithms, and coding logic skills that are commonly required in software development and technical interviews."
  },
  {
    "question": "What career opportunities are available after this training?",
    "answer": "Learners can prepare for software development roles, Python programming careers, coding interviews, and advanced computer science learning paths."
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
            <Link className={styles.primary} href={"/contact?course=data-structures"}>Ask about this course</Link>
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
        <Link className={styles.ctaLink} href={"/contact?course=data-structures"}>Contact Netcoder</Link>
      </section>
    </main>
  );
}
