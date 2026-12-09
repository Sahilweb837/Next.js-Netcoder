import Link from "next/link";
import Image from "next/image";
import Navigation from "./Navigation";

const campus = [
  ["Design & Multimedia", ["Graphic Designing|foundation-graphic", "Web Designing|web-designing", "UI & UX Design|ui-ux", "Animation|animation", "Motion Graphics|motion-graphics", "AutoCAD|autocad"]],
  ["Web & Technology", ["Web Development|web-development", "Full Stack Development|fullstack-web-development", "MERN Stack|mern-stack", "PHP Training|php-training", "WordPress|wordpress"]],
  ["Professional Training", ["Data Analytics|data-analytics", "Cyber Security|cyber-security", "Ethical Hacking|ethical-hacking", "Software Engineering|software-engineering", "DevOps|devops-course"]],
];
const online = ["Full Stack & Apps|web-app-online", "Digital Marketing|digital-marketing-online", "Data Science|data-science-online", "Data Analytics|data-analytics-online", "Ethical Hacking|ethical-hacking-online"];

function MenuGroup({ title, items }: { title: string; items: string[] }) {
  return <div className="imported-menu-group"><h3>{title}</h3>{items.map((entry) => { const [label, href] = entry.split("|"); return <Link key={href} href={`/${href}`}>{label}</Link>; })}</div>;
}

export default function Header() {
  return <header className="imported-header"><div className="imported-header-inner">
    <Link href="/" className="imported-brand" aria-label="Netcoder Technology home"><Image src="/site-assets/images/logo.png" alt="Netcoder Technology" width={220} height={80} priority /></Link>
    <nav className="imported-primary-nav" aria-label="Primary navigation">
      <div className="imported-nav-item"><Link href="/on-campus-courses">On-Campus Courses⌄</Link><div className="imported-mega">{campus.map(([title, items]) => <MenuGroup key={title as string} title={title as string} items={items as string[]} />)}</div></div>
      <div className="imported-nav-item"><Link href="/web-app-online">Online Courses⌄</Link><div className="imported-mega imported-mega-small"><MenuGroup title="Online Professional Courses" items={online} /></div></div>
      <Link href="/services">Services</Link><Link href="/blogs">Blog</Link>
    </nav>
    <div className="imported-header-actions"><Link className="imported-contact" href="/contact">Contact</Link><Navigation /></div>
  </div></header>;
}
