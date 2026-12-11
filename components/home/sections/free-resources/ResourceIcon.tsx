import type { ReactNode } from "react";
import styles from "./free-resources.module.css";

type ResourceIconName = "code" | "python" | "java" | "javascript" | "compiler" | "quiz" | "masterclass";

const iconPaths: Record<ResourceIconName, ReactNode> = {
  code: <><path d="m9 8-4 4 4 4M15 8l4 4-4 4M14 5l-4 14" /></>,
  python: <><path d="M12 3c-4.2 0-4.5 1.8-4.5 4v2h7v1H6.6C4.6 10 3 11.8 3 15s1.7 5 4.2 5h2.3v-3c0-2.2 1.8-4 4-4h4.1c2 0 3.4-1.5 3.4-3.5V7c0-2.7-2.2-4-5-4H12Z" /><circle cx="10" cy="6" r=".7" fill="currentColor" stroke="none" /><path d="M12 21c4.2 0 4.5-1.8 4.5-4v-2h-7v-1h7.9c2 0 3.6-1.8 3.6-5s-1.7-5-4.2-5h-2.3v3c0 2.2-1.8 4-4 4H4.4C2.4 11 1 12.5 1 14.5V17c0 2.7 2.2 4 5 4H12Z" /><circle cx="14" cy="18" r=".7" fill="currentColor" stroke="none" /></>,
  java: <><path d="M9 19h8M7 16h12M9 13h8M10 10c-2-2 3-3 1-6M14 10c-2-2 3-3 1-6M6 13c-1 4 1 6 4 6" /><path d="M18 13c1 4-1 6-4 6" /></>,
  javascript: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v7a2 2 0 0 1-4 0M16 15c0 2 4 2 4 0 0-1.4-4-1.4-4-3s4-2 4 0" /></>,
  compiler: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 8h18M7 6h.01M10 6h.01M8 12l-2 2 2 2m4-4 2 2-2 2m4-4h2" /></>,
  quiz: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m7 9 1.5 1.5L11 8m2 2h4m-10 6 1.5 1.5L11 15m2 2h4" /></>,
  masterclass: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" /></>,
};

export default function ResourceIcon({ name }: { name: ResourceIconName }) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {iconPaths[name]}
      </svg>
    </span>
  );
}

export type { ResourceIconName };
