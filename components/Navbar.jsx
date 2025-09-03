import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center text-white">
        <h1 className="text-2xl font-bold">School App</h1>
        <div className="space-x-6">
          <Link href="/addSchool" className="hover:underline">
            Add School
          </Link>
          <Link href="/showSchools" className="hover:underline">
            Show Schools
          </Link>
        </div>
      </div>
    </nav>
  );
}
