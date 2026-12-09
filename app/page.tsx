import AcademyHome from "@/components/home/AcademyHome";
import { pageMetadata } from "@/app/site-metadata";

export const metadata = pageMetadata(
  "/",
  "Netcoder — Mentorship & Career Academy",
  "Turn your potential into a career-ready tech builder with mentor-led courses, live projects, internships, and placement support at Netcoder Technology in Dharamshala and online.",
);

export default function Home() {
  return <AcademyHome />;
}
