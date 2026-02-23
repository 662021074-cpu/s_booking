"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingPage() {
  const router = useRouter();

  const [room, setRoom] = useState("Studio A");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [success, setSuccess] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time) {
      alert("กรุณาเลือกวันที่และเวลา");
      return;
    }

    setSuccess(true);
  };

  return (
    <main className="min-h-screen bg-[#2b1d14] text-[#f5e6d3] p-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl text-[#d6b48a]">
          จองห้องสตูดิโอ 🎵
        </h1>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-gray-600 px-4 py-2 rounded-lg hover:opacity-80 transition"
        >
          กลับ Dashboard
        </button>
      </div>

      {!success ? (
        <div className="max-w-xl mx-auto bg-[#3a2a1f] p-8 rounded-3xl border border-[#4a3729] shadow-xl">
          <form onSubmit={handleBooking} className="space-y-6">

            {/* เลือกห้อง */}
            <div>
              <label className="block text-sm text-[#cbb9a6] mb-1">
                เลือกห้อง
              </label>
              <select
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729]"
              >
                <option>Studio A</option>
                <option>Studio B</option>
                <option>Studio C</option>
              </select>
            </div>

            {/* วันที่ */}
            <div>
              <label className="block text-sm text-[#cbb9a6] mb-1">
                วันที่
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729]"
                required
              />
            </div>

            {/* เวลา */}
            <div>
              <label className="block text-sm text-[#cbb9a6] mb-1">
                เวลา
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729]"
                required
              >
                <option value="">-- เลือกช่วงเวลา --</option>
                <option>09:00 - 12:00</option>
                <option>13:00 - 16:00</option>
                <option>17:00 - 20:00</option>
              </select>
            </div>

            {/* หมายเหตุ */}
            <div>
              <label className="block text-sm text-[#cbb9a6] mb-1">
                หมายเหตุเพิ่มเติม
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729]"
                rows={3}
                placeholder="เช่น บันทึกเสียงร้อง / ทำ Podcast"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#d6b48a] text-[#2b1d14] py-3 rounded-full hover:opacity-80 transition"
            >
              ยืนยันการจอง
            </button>

          </form>
        </div>
      ) : (
        <div className="text-center mt-20">
          <h2 className="text-2xl text-green-400 mb-6">
            ✅ จองห้องสำเร็จแล้ว
          </h2>
          <button
            onClick={() => router.push("/dashboard")}
            className="bg-[#d6b48a] text-[#2b1d14] px-6 py-3 rounded-full hover:opacity-80 transition"
          >
            กลับไป Dashboard
          </button>
        </div>
      )}

    </main>
  );
}