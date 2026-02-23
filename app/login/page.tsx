import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <Link
        href="/login"
        className="bg-yellow-500 text-black px-6 py-3 rounded-lg"
      >
        ไปหน้า Login
      </Link>
    </main>
  );
}