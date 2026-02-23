"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Booking = {
  id: number;
  room: string;
  date: string;
  time: string;
  price: number;
  status: string;
};

export default function HistoryPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const mockData: Booking[] = [
      {
        id: 1,
        room: "ห้องบันทึกเสียง",
        date: "2026-02-25",
        time: "14:00",
        price: 1500,
        status: "ชำระแล้ว",
      },
      {
        id: 2,
        room: "ห้องถ่ายภาพ",
        date: "2026-02-26",
        time: "10:00",
        price: 1500,
        status: "รอดำเนินการ",
      },
    ];

    setBookings(mockData);
  }, []);

  return (
    <div className="min-h-screen bg-[#1a120b] text-white p-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          ประวัติการจอง
        </h1>

        <div className="bg-[#2b1d14] rounded-2xl overflow-hidden shadow-lg">
          <table className="w-full text-left">
            <thead className="bg-[#3a2618]">
              <tr>
                <th className="p-4">ห้อง</th>
                <th className="p-4">วันที่</th>
                <th className="p-4">เวลา</th>
                <th className="p-4">ราคา</th>
                <th className="p-4">สถานะ</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-[#3a2618]"
                >
                  <td className="p-4">{booking.room}</td>
                  <td className="p-4">{booking.date}</td>
                  <td className="p-4">{booking.time}</td>
                  <td className="p-4">
                    {booking.price.toLocaleString()} บาท
                  </td>
                  <td className="p-4 text-green-400">
                    {booking.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          onClick={() => router.push("/dashboard")}
          className="mt-8 bg-[#d6b48a] text-black px-6 py-2 rounded-full"
        >
          ← กลับ Dashboard
        </button>

      </div>
    </div>
  );
}