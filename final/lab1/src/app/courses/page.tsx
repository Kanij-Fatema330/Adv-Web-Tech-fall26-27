import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../registration/data";

export default function CoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>

      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Code</th>
            <th>Course Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((course) => {
            const codeQuery = course.code.replace(" ", "-");
            const seatsLeft = MAX_SEATS - course.enrolled;

            let seatText = `${course.enrolled}/${MAX_SEATS} (${seatsLeft} seats left)`;
            if (course.enrolled >= MAX_SEATS) {
              seatText = `${course.enrolled}/${MAX_SEATS} FULL`;
            }

            const prereqLabel =
              course.prereq.length > 0 ? course.prereq.join(", ") : "None";

            return (
              <tr key={course.code}>
                <td>
                  <Link href={`/courses/detail?code=${codeQuery}`}>
                    {course.code}
                  </Link>
                </td>
                <td>{course.name}</td>
                <td>{course.credits}</td>
                <td>{prereqLabel}</td>
                <td>{seatText}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}