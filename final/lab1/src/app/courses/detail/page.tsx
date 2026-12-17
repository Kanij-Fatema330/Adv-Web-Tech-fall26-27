import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../registration/data";
export default async function CourseDetailPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">
        {course.code} - {course.name}
      </h1>
      <p>Credits: {course.credits}</p>
      <p>
        Prerequisite: {course.prereq.length ? course.prereq.join(", ") : "None"}
      </p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}
      </p>
      <p>
        Status:{" "}
        {missingPrereq
          ? `Not eligible: missing ${missingPrereq}`
          : "Eligible"}
      </p>
    </div>
  );
}