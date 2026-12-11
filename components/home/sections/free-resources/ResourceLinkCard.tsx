import Link from "next/link";
import ResourceIcon, { type ResourceIconName } from "./ResourceIcon";
import styles from "./free-resources.module.css";

type ResourceLinkCardProps = {
  title: string;
  href: string;
  icon: ResourceIconName;
  featured?: boolean;
};

export default function ResourceLinkCard({ title, href, icon, featured = false }: ResourceLinkCardProps) {
  return (
    <Link className={`${styles.card} ${featured ? styles.featuredCard : ""}`} href={href}>
      <ResourceIcon name={icon} />
      <span className={styles.cardTitle}>{title}</span>
      <span className={styles.cardArrow} aria-hidden="true">↗</span>
    </Link>
  );
}
