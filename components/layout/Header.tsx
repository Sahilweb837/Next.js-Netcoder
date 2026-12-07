import Link from "next/link";
import { PageLink } from "@/components/layout/PageTransition";
import Image from "next/image";
import Navigation from "./Navigation";

const headerLinks = [
  { label: "Online Programs", href: "/#programs" },
  { label: "All Courses", href: "/courses" },
  { label: "On-Campus", href: "/#campus" },
  { label: "Masterclasses", href: "/#masterclasses" },
  { label: "Free Resources", href: "/resources" },
  { label: "About Us", href: "/who-we-are" },
];

export default function Header() {
  return (
    <header>
      <div className="bar wrap">
        <PageLink href="/" className="wordmark" aria-label="Netcoder Technology home">
          <Image
            src="/images/logo/logo.png"
            alt="Netcoder Technology"
            width={400}
            height={160}
            priority
          />
        </PageLink>

        <nav className="header-nav" aria-label="Primary navigation">
          {headerLinks.map((item) => (
            <PageLink key={item.href} href={item.href}>
              {item.label}
            </PageLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/login" className="header-login-outline">
            Login
          </Link>
          <Link href="/signup" className="header-login">
            Join for Free
          </Link>
          <Navigation />
        </div>
      </div>
    </header>
  );
}
