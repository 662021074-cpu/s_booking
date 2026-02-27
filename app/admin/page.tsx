"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookings() {
      const res = await fetch("/api/bookings");

      if (res.status === 401) {
        alert("Unauthorized");
        router.push("/login");
        return;
      }

      if (res.status === 403) {
        alert("Forbidden");
        router.push("/dashboard");
        return;
      }

      const data = await res.json();
      setBookings(data);
      setLoading(false);
    }

    fetchBookings();
  }, [router]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

      <div className="space-y-4">
        {bookings.map((b) => (
          <div key={b.id} className="p-4 bg-gray-800 rounded">
            <p>User: {b.user?.email}</p>
            <p>Room: {b.room?.name}</p>
            <p>Date: {new Date(b.date).toLocaleDateString()}</p>
            <p>Time: {b.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}