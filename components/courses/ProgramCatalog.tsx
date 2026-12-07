"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "@/app/courses/catalog.module.css";

export interface CatalogProgramSummary {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: string;
  durationLabel: string;
  durationHours: number;
  totalClasses: number;
  priceLabel: string;
  priceType: "Free" | "Paid";
  banner: string;
  instructor: string;
  moduleTitles: string[];
  skills: string[];
}

const CATEGORIES = [
  "All",
  "Web Development",
  "Design",
  "Programming",
  "Digital Marketing",
  "Multimedia",
];

export default function ProgramCatalog({
  programs,
}: {
  programs: CatalogProgramSummary[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("");
  const [sortBy, setSortBy] = useState<"recommended" | "short" | "long">("recommended");

  const search = query.trim().toLowerCase();
  const filtered = programs
    .filter((program) => {
      if (category !== "All" && program.category !== category) return false;
      if (level && program.level !== level) return false;
      if (!search) return true;
      return [
        program.title,
        program.subtitle,
        program.description,
        program.category,
        program.instructor,
        ...program.skills,
        ...program.moduleTitles,
      ].some((item) => item.toLowerCase().includes(search));
    })
    .sort((a, b) => {
      if (sortBy === "short") return a.durationHours - b.durationHours;
      if (sortBy === "long") return b.durationHours - a.durationHours;
      return 0;
    });

  return (
    <section className={styles.sectionBlock} aria-labelledby="career-programs-heading">
      <div className={styles.toolbar}>
        <div>
          <h2 id="career-programs-heading">Career &amp; LMS Training Programs</h2>
          <p>
            Select any program below to enroll in the Student LMS, track classes attended, and earn completion certificates.
          </p>
        </div>

        <div className={styles.filters}>
          <input
            type="search"
            aria-label="Search career programs"
            placeholder="Search programs or skills"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            aria-label="Filter programs by level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">All levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select
            aria-label="Sort programs"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "recommended" | "short" | "long")}
          >
            <option value="recommended">Recommended</option>
            <option value="short">Shortest duration</option>
            <option value="long">Longest duration</option>
          </select>
        </div>
      </div>

      <div className={styles.categoryRow} role="tablist" aria-label="Filter career programs by category">
        {CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.catBtn} ${active ? styles.catBtnActive : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          );
        })}
      </div>

      <p className={styles.count} role="status">
        Showing {filtered.length} of {programs.length} training programs
      </p>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <h3>No matching training programs</h3>
          <button
            type="button"
            className={styles.start}
            onClick={() => {
              setQuery("");
              setCategory("All");
              setLevel("");
            }}
          >
            Reset program filters
          </button>
        </div>
      ) : (
        <div className={styles.programGrid}>
          {filtered.map((program, idx) => (
            <article
              key={program.id}
              id={`program-${program.id}`}
              className={styles.programCard}
            >
              <div className={styles.programThumb}>
                <Image
                  src={program.banner}
                  alt={program.title}
                  fill
                  priority={idx < 3}
                  sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className={styles.priceBadge}>
                  {program.priceType === "Free" ? "Free" : program.priceLabel}
                </span>
              </div>

              <div className={styles.programBody}>
                <div className={styles.programMeta}>
                  <span className={styles.programCatPill}>{program.category}</span>
                  <span className={styles.programLevel}>{program.level}</span>
                </div>

                <h3>{program.title}</h3>
                <p className={styles.programDesc}>{program.description}</p>

                <div className={styles.programFacts}>
                  <span>{program.totalClasses} Classes</span>
                  <span>&middot;</span>
                  <span>{program.moduleTitles.length} Modules</span>
                  <span>&middot;</span>
                  <span>{program.durationLabel}</span>
                  <span>&middot;</span>
                  <span>Mentor: {program.instructor}</span>
                </div>

                <details className={styles.syllabusDetails}>
                  <summary>View program modules ({program.moduleTitles.length})</summary>
                  <ul>
                    {program.moduleTitles.map((title) => (
                      <li key={title}>{title}</li>
                    ))}
                  </ul>
                </details>

                <div className={styles.programActions}>
                  <Link
                    href={`/login?next=/dashboard/courses/${program.id}`}
                    className={styles.primaryActionBtn}
                  >
                    Select in LMS &rarr;
                  </Link>
                  <Link
                    href={`/dashboard/courses/${program.id}/enroll`}
                    className={styles.outlineActionBtn}
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
