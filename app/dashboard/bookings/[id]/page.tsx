"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function BookingDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function fetchBooking() {
      try {
        const res = await fetch(`/api/bookings/${id}`);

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

        if (res.status === 404) {
          alert("Not found");
          router.push("/dashboard");
          return;
        }

        const data = await res.json();
        setBooking(data);
      } catch (error) {
        console.error(error);
        alert("Error loading booking");
      } finally {
        setLoading(false);
      }
    }

    fetchBooking();
  }, [id, router]);

  async function handleDelete() {
    const confirmDelete = confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    const res = await fetch(`/api/bookings/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Deleted successfully");
      router.push("/dashboard");
    } else if (res.status === 403) {
      alert("Forbidden");
    } else {
      alert("Error deleting booking");
    }
  }

  if (loading) return <p>Loading...</p>;
  if (!booking) return <p>No booking found</p>;

  return (
    <div className="min-h-screen bg-[#1e1208] text-white p-10">
      <div className="max-w-xl mx-auto bg-[#2b1a0f] rounded-2xl p-8 shadow-lg">
        <h1 className="text-2xl font-bold mb-6">📋 Booking Detail</h1>

        <div className="space-y-3">
          <p>
            <strong>Room:</strong> {booking.room?.name}
          </p>
          <p>
            <strong>Date:</strong>{" "}
            {new Date(booking.date).toLocaleDateString()}
          </p>
          <p>
            <strong>Time:</strong> {booking.time}
          </p>
          <p>
            <strong>Price:</strong> {booking.price} บาท
          </p>
          {booking.slipUrl && (
            <p>
              <strong>Slip:</strong>{" "}
              <a
                href={booking.slipUrl}
                target="_blank"
                className="text-blue-400 underline"
              >
                View Slip
              </a>
            </p>
          )}
        </div>

        <div className="flex gap-4 mt-8">
          <Link
            href={`/dashboard/bookings/${booking.id}/edit`}
            className="bg-yellow-500 text-black px-4 py-2 rounded-lg"
          >
            Edit
          </Link>

          <button
            onClick={handleDelete}
            className="bg-red-600 px-4 py-2 rounded-lg"
          >
            Delete
          </button>

          <Link
            href="/dashboard"
            className="bg-gray-600 px-4 py-2 rounded-lg"
          >
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}