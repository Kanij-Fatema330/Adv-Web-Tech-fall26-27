import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome, {student.name}</h1>
      <p>ID: {student.id}</p>
      <p>Completed: {student.completed.join(", ")}</p>


      <Link
        href="/registration/register">"Registration Start"</Link>
    </div>
  );
}