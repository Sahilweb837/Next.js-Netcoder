"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Navigation from "./Navigation";

const menus = {
  campus: {
    label: "On-Campus Courses",
    description: "Learn in person with mentors, practical projects and career support.",
    groups: [
      { title: "Design & multimedia", links: [["Graphic Designing", "/foundation-graphic"], ["Web Designing", "/web-designing"], ["UI & UX Design", "/ui-ux"], ["Animation", "/animation"]] },
      { title: "Web & technology", links: [["Web Development", "/web-development"], ["Full Stack Development", "/fullstack-web-development"], ["MERN Stack", "/fullstack-web-development"], ["WordPress", "/wordpress"]] },
      { title: "Professional training", links: [["Data Analytics", "/data-analytics"], ["Cyber Security", "/cyber-security"], ["Ethical Hacking", "/ethical-hacking"], ["DevOps", "/devops-course"]] },
    ],
  },
  online: {
    label: "Online Courses",
    description: "Flexible online learning, guided by experienced mentors.",
    groups: [
      { title: "Development", links: [["Full Stack & Apps", "/web-app-online"], ["Web Development", "/web-app-online"], ["Python", "/courses"]] },
      { title: "Data & security", links: [["Data Science", "/data-science-online"], ["Data Analytics", "/data-analytics-online"], ["Ethical Hacking", "/ethical-hacking-online"]] },
      { title: "Business & growth", links: [["Digital Marketing", "/digital-marketing-online"], ["Browse all courses", "/courses"]] },
    ],
  },
} as const;

const quickLinks = ["Web Development", "Graphic Design", "UI & UX", "Data Analytics", "Digital Marketing", "Full Stack"];

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<keyof typeof menus | null>(null);
  const [activeCategory, setActiveCategory] = useState<keyof typeof menus>("campus");
  const menu = activeMenu ? menus[activeMenu] : null;

  return <header className="imported-header" onMouseLeave={() => setActiveMenu(null)}>
    <div className="imported-header-inner">
      <Link href="/" className="imported-brand" aria-label="Netcoder Technology home"><Image src="/site-assets/images/logo.png" alt="Netcoder Technology" width={220} height={80} priority /></Link>
      <nav className="imported-primary-nav" aria-label="Primary navigation">
        {(Object.keys(menus) as (keyof typeof menus)[]).map((key) => <button key={key} type="button" className="imported-nav-toggle" aria-expanded={activeMenu === key} aria-controls="course-mega-menu" onMouseEnter={() => { setActiveCategory("campus"); setActiveMenu(key); }} onFocus={() => { setActiveCategory("campus"); setActiveMenu(key); }} onClick={() => { setActiveCategory("campus"); setActiveMenu(activeMenu === key ? null : key); }}>
          {menus[key].label}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
        </button>)}
        <Link href="/services">Services</Link><Link href="/blogs">Insights</Link>
      </nav>
      <div className="imported-header-actions"><a className="imported-phone" href="tel:+919816732055"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.9 3.2 2 2 0 0 1 3.9 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.8 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.6Z" /></svg><span>+91 98167 32055</span></a><Link className="imported-contact" href="/contact">Let&apos;s talk <span aria-hidden="true">→</span></Link><Navigation /></div>
    </div>
    {menu && <div id="course-mega-menu" className="imported-mega-shell" onMouseEnter={() => setActiveMenu(activeCategory)}>
        <div className="imported-mega-content">
        <div className="imported-mega-rail">
          <p className="imported-mega-label">Explore learning</p>
          {(Object.keys(menus) as (keyof typeof menus)[]).map((key) => <button key={key} type="button" className={`imported-mega-category${activeCategory === key ? " is-active" : ""}`} onMouseEnter={() => setActiveCategory(key)} onFocus={() => setActiveCategory(key)} onClick={() => { setActiveCategory(key); setActiveMenu(key); }}><strong>{key === "campus" ? "Learn on campus" : "Learn online"}</strong><span>{key === "campus" ? "Mentor-led, practical programs" : "Flexible courses from anywhere"}<b aria-hidden="true">→</b></span></button>)}
          <Link href={activeCategory === "campus" ? "/on-campus-courses" : "/courses"} className="imported-all-link">All courses <span aria-hidden="true">→</span></Link>
        </div>
        <div className="imported-mega-main">
          <p className="imported-mega-intro">{menus[activeCategory].description}</p>
          <div className="imported-mega-groups">{menus[activeCategory].groups.map((group) => <section className="imported-menu-group" key={group.title}><h3>{group.title}</h3>{group.links.map(([label, href]) => <Link key={label} href={href}>{label}<span aria-hidden="true">↗</span></Link>)}</section>)}</div>
        </div>
      </div>
      <div className="imported-mega-footer"><strong>Popular learning paths</strong><div>{quickLinks.map((label) => <Link key={label} href={label === "Digital Marketing" ? "/digital-marketing-online" : "/courses"}>{label}</Link>)}</div><Link className="imported-footer-all" href="/courses">View all <span aria-hidden="true">→</span></Link></div>
    </div>}
  </header>;
}
