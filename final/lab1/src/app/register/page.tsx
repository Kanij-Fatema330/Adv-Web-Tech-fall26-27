"use client";
import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
} from "../registration/data";
import CourseRow from "../registration/CourseRow";
import RegisteredList from "../registration/RegisteredList";

export default function RegisterPage() {
  const [courses, setCourses] = useState(initialCourses);
  const [registered, setRegistered] = useState<typeof initialCourses>([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const totalCredits = registered.reduce((sum, item) => sum + item.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    const alreadyTaken = registered.some((c) => c.code === code);
    if (alreadyTaken) {
      setIsError(true);
      setMessage(`You already registered for ${code}.`);
      return;
    }

    const missingPrereq = course.prereq.find(
      (p) => !student.completed.includes(p)
    );
    if (missingPrereq) {
      setIsError(true);
      setMessage(`Cannot take ${code}. Missing prerequisite: ${missingPrereq}.`);
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setIsError(true);
      setMessage(`${code} is already full (${MAX_SEATS}/${MAX_SEATS}).`);
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setIsError(true);
      setMessage(
        `Cannot take ${code}. Total credits would exceed ${MAX_CREDITS}.`
      );
      return;
    }

    const updated = { ...course, enrolled: course.enrolled + 1 };

    setRegistered([...registered, updated]);
    setCourses(courses.map((c) => (c.code === code ? updated : c)));
    setIsError(false);
    setMessage(`Added ${code}.`);
  }

  function handleDrop(code: string) {
    const found = registered.find((c) => c.code === code);
    if (!found) return;

    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) => {
        if (c.code === code) {
          return {
            ...c,
            enrolled: c.enrolled > 0 ? c.enrolled - 1 : 0,
          };
        }
        return c;
      })
    );
    setIsError(false);
    setMessage(`Dropped ${code}.`);
  }

  return (
    <div>
      <h1>Course Registration</h1>
      <p>
        {student.name} ({student.id}) | Completed:{" "}
        {student.completed.join(", ")}
      </p>

     {message && <p>{message}</p>}

      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <CourseRow key={course.code} course={course} onTake={handleTake} />
          ))}
        </tbody>
      </table>

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={handleDrop}
      />
    </div>
  );
}