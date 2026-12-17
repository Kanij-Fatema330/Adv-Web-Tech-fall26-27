import { MAX_SEATS } from "./data";

type CourseItem = {
  code: string;
  name: string;
  credits: number;
  prereq: string[];
  enrolled: number;
};

export default function CourseRow({
  course,
  onTake,
}: {
  course: CourseItem;
  onTake: (code: string) => void;
}) {
  const seatStatus =
    course.enrolled >= MAX_SEATS
      ? `${course.enrolled}/${MAX_SEATS} FULL`
      : `${course.enrolled}/${MAX_SEATS} (${MAX_SEATS - course.enrolled} seats left)`;

  return (
    <tr>
      <td className="border p-2">{course.code}</td>
      <td className="border p-2">{course.name}</td>
      <td className="border p-2">{course.credits}</td>
      <td className="border p-2">
        {course.prereq.length ? course.prereq.join(", ") : "None"}
      </td>
      <td className="border p-2">{seatStatus}</td>
      <td className="border p-2">
        <button
          onClick={() => onTake(course.code)}
        >
          Take
        </button>
      </td>
    </tr>
  );
}