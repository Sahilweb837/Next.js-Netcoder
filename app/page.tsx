import AcademyHome, { type AcademyCoursePreview } from "@/components/home/AcademyHome";
import { pageMetadata } from "@/app/site-metadata";
import { getCourseTotalClasses, lmsCourses } from "@/data/lms-courses";

export const metadata = pageMetadata(
  "/",
  "Netcoder — Mentorship & Career Academy",
  "Turn your potential into a career-ready tech builder with mentor-led courses, live projects, internships, and placement support at Netcoder Technology in Dharamshala and online.",
);

const allCourses: AcademyCoursePreview[] = lmsCourses.map((course) => ({
  id: course.id,
  title: course.title,
  subtitle: course.subtitle,
  category: course.category,
  level: course.level,
  durationLabel: course.durationLabel,
  totalClasses: getCourseTotalClasses(course),
  moduleCount: course.modules.length,
  priceLabel: course.priceLabel,
  priceType: course.priceType,
  banner: course.banner,
}));

export default function Home() {
  return <AcademyHome courses={allCourses} />;
}
