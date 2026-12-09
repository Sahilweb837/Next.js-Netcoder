"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import Navigation from "./Navigation";

const navItems = [
  { id: "campus", label: "On-Campus Courses" },
  { id: "online", label: "Online Courses" },
] as const;

const courseCategories = [
  { id: "design", title: "Design & Multimedia Courses", links: [["Graphic Designing", "/foundation-graphic"], ["Web Designing", "/web-designing"], ["UI & UX Design", "/ui-ux"], ["2D/3D Animation", "/animation"], ["Motion Graphics", "/motion-graphics"], ["Graphics & Web Designing", "/graphic-and-web-designing"], ["Digital Content Creator", "/digital-content-creator"], ["Auto CAD", "/autocad"]] },
  { id: "web", title: "CMS & Web Technologies Courses", links: [["Web Development", "/web-development"], ["Full Stack Development", "/fullstack-web-development"], ["MERN Stack", "/fullstack-web-development"], ["MEAN Stack", "/mean-stack"], ["PHP Training", "/php-training"], ["WordPress", "/wordpress"]] },
  { id: "professional", title: "Professional Training Courses", links: [["Data Science & Business Analytics", "/business-analytics"], ["Data Science & Machine Learning", "/data-science-machine-learning"], ["Data Analytics", "/data-analytics"], ["Complete Cyber Security Course", "/cyber-security"], ["Ethical Hacking", "/ethical-hacking"], ["Software Engineering With Python", "/software-engineering"]] },
  { id: "marketing", title: "Digital Marketing Courses", links: [["Digital Marketing", "/digital-marketing"], ["Social Media Marketing", "/social-media-marketing"], ["SEO Course", "/seo-course"]] },
  { id: "additional", title: "Additional Courses", links: [["System Design & Operating Systems", "/system-design"], ["Algorithm & Data Structures In Python", "/data-structures"], ["DevOps Course", "/devops-course"]] },
] as const;

const quickLinks = ["Web Development", "Graphic Design", "UI & UX", "Data Analytics", "Digital Marketing", "Full Stack"];
const onlineLinks = [
  ["Full Stack & Apps", "/web-app-online"],
  ["Digital Marketing", "/digital-marketing-online"],
  ["Data Science", "/data-science-online"],
  ["Data Analytics", "/data-analytics-online"],
  ["Ethical Hacking", "/ethical-hacking-online"],
] as const;

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<(typeof navItems)[number]["id"] | null>(null);
  const [activeCategory, setActiveCategory] = useState<(typeof courseCategories)[number]["id"]>("design");
  const [isScrolled, setIsScrolled] = useState(false);
  const category = courseCategories.find((item) => item.id === activeCategory) ?? courseCategories[0];

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 8);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  return <header className={`imported-header${isScrolled ? " is-scrolled" : ""}`} onMouseLeave={() => setActiveMenu(null)}>
    <div className="imported-header-inner">
      <Link href="/" className="imported-brand" aria-label="Netcoder Technology home"><Image src="/site-assets/images/logo.png" alt="Netcoder Technology" width={220} height={80} priority /></Link>
      <nav className="imported-primary-nav" aria-label="Primary navigation">
        {navItems.map(({ id, label }) => <button key={id} type="button" className="imported-nav-toggle" aria-expanded={activeMenu === id} aria-controls="course-mega-menu" onMouseEnter={() => { setActiveCategory("design"); setActiveMenu(id); }} onFocus={() => { setActiveCategory("design"); setActiveMenu(id); }} onClick={() => { setActiveCategory("design"); setActiveMenu(activeMenu === id ? null : id); }}>
          {label}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
        </button>)}
        <Link href="/services">Services</Link><Link href="/blogs">Insights</Link>
      </nav>
      <div className="imported-header-actions"><a className="imported-phone" href="tel:+919816732055"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.9 3.2 2 2 0 0 1 3.9 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.8 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.6Z" /></svg><span>+91 98167 32055</span></a><Link className="imported-contact" href="/contact">Let&apos;s talk <span aria-hidden="true">→</span></Link><Navigation /></div>
    </div>
    {activeMenu === "online" ? <div id="course-mega-menu" className="imported-mega-shell">
      <div className="imported-mega-content">
        <div className="imported-mega-rail">
          <p className="imported-mega-label">Course categories</p>
          <button type="button" className="imported-mega-category is-active" aria-current="true"><strong>Online Professional Courses</strong><span><b aria-hidden="true">→</b></span></button>
        </div>
        <div className="imported-mega-main">
          <div className="imported-mega-groups"><section className="imported-menu-group" aria-live="polite"><h3>Online Professional Courses</h3>{onlineLinks.map(([label, href]) => <Link key={label} href={href}>{label}<span aria-hidden="true">↗</span></Link>)}</section></div>
        </div>
      </div>
      <div className="imported-mega-footer"><strong>Popular learning paths</strong><div>{quickLinks.map((label) => <Link key={label} href={label === "Digital Marketing" ? "/digital-marketing-online" : "/courses"}>{label}</Link>)}</div><Link className="imported-footer-all" href="/courses">View all <span aria-hidden="true">→</span></Link></div>
    </div> : activeMenu === "campus" && <div id="course-mega-menu" className="imported-mega-shell">
        <div className="imported-mega-content">
        <div className="imported-mega-rail">
          <p className="imported-mega-label">Course categories</p>
          {courseCategories.map((item) => <button key={item.id} type="button" className={`imported-mega-category${activeCategory === item.id ? " is-active" : ""}`} onMouseEnter={() => setActiveCategory(item.id)} onFocus={() => setActiveCategory(item.id)} onClick={() => setActiveCategory(item.id)}><strong>{item.title}</strong><span><b aria-hidden="true">→</b></span></button>)}
          <Link href="/on-campus-courses" className="imported-all-link">All courses <span aria-hidden="true">→</span></Link>
        </div>
        <div className="imported-mega-main">
          <div className="imported-mega-groups"><section className="imported-menu-group" aria-live="polite"><h3>{category.title}</h3>{category.links.map(([label, href]) => <Link key={label} href={href}>{label}<span aria-hidden="true">↗</span></Link>)}</section></div>
        </div>
      </div>
      <div className="imported-mega-footer"><strong>Popular learning paths</strong><div>{quickLinks.map((label) => <Link key={label} href={label === "Digital Marketing" ? "/digital-marketing-online" : "/courses"}>{label}</Link>)}</div><Link className="imported-footer-all" href="/courses">View all <span aria-hidden="true">→</span></Link></div>
    </div>}
  </header>;
}
