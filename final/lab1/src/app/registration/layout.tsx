import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav className="flex gap-4 p-4 border-b">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/detail?code=CSC-2106">
          Course Detail
        </Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <div className="p-4">{children}</div>
    </div>
  );
}