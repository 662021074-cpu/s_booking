"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditBooking() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [roomId, setRoomId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [price, setPrice] = useState("");
  const [slipUrl, setSlipUrl] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔹 โหลดข้อมูลเดิม
  useEffect(() => {
    if (!id) return;

    async function fetchBooking() {
      const res = await fetch(`/api/bookings/${id}`);

      if (!res.ok) {
        alert("Unauthorized or Not Found");
        router.push("/dashboard");
        return;
      }

      const data = await res.json();

      setRoomId(data.roomId?.toString() || "");
      setDate(data.date?.split("T")[0] || "");
      setTime(data.time || "");
      setPrice(data.price?.toString() || "");
      setSlipUrl(data.slipUrl || "");

      setLoading(false);
    }

    fetchBooking();
  }, [id, router]);

  // 🔹 submit update
  async function handleSubmit(e: any) {
    e.preventDefault();

    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        roomId,
        date,
        time,
        price,
        slipUrl,
      }),
    });

    if (res.ok) {
      alert("Updated successfully");
      router.push(`/dashboard/bookings/${id}`);
    } else if (res.status === 403) {
      alert("Forbidden");
    } else {
      alert("Error updating booking");
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-[#1e1208] text-white p-10">
      <div className="max-w-xl mx-auto bg-[#2b1a0f] rounded-2xl p-8 shadow-lg">
        <h1 className="text-2xl font-bold mb-6">✏️ Edit Booking</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label>Room ID</label>
            <input
              type="number"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="w-full p-2 rounded text-black"
              required
            />
          </div>

          <div>
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2 rounded text-black"
              required
            />
          </div>

          <div>
            <label>Time</label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-2 rounded text-black"
              required
            />
          </div>

          <div>
            <label>Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full p-2 rounded text-black"
              required
            />
          </div>

          <div>
            <label>Slip URL (optional)</label>
            <input
              type="text"
              value={slipUrl}
              onChange={(e) => setSlipUrl(e.target.value)}
              className="w-full p-2 rounded text-black"
            />
          </div>

          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              className="bg-yellow-500 text-black px-4 py-2 rounded-lg"
            >
              Update
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              className="bg-gray-600 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}