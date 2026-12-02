import type { Course } from "@/data/courses";

export default function CourseCard({ course, children }: { course: Course; children: React.ReactNode }) {
  return (
    <article className="course-card">
      <span className={`course-icon ${course.tone}`} aria-hidden="true">{course.icon}</span>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <div className="course-meta"><span>{course.level}</span><span>{course.duration}</span></div>
      {children}
    </article>
  );
}
