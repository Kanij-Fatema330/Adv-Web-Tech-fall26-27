import { MAX_CREDITS } from "./data";

type CourseItem = {
  code: string;
  name: string;
  credits: number;
  prereq: string[];
  enrolled: number;
};

export default function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: CourseItem[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="border p-4 space-y-3">
      <h2 className="font-bold">Registered Courses</h2>
      <p>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>

      {registered.length === 0 ? (
        <p>No courses added yet.</p>
      ) : (
        <ul className="space-y-2">
          {registered.map((c) => (
            <li key={c.code} className="flex justify-between border p-2">
              <span>
                {c.code} ({c.credits} cr)
              </span>
              <button
                onClick={() => onDrop(c.code)}
                className="px-2 py-1 border"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}