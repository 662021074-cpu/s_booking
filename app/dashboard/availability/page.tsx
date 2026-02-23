"use client";

import { useRouter } from "next/navigation";

export default function AvailabilityPage() {
  const router = useRouter();

  const rooms = [
    { name: "ห้องบันทึกเสียง", status: "ว่าง", time: "09:00 - 12:00" },
    { name: "ห้องบันทึกเสียง", status: "ไม่ว่าง", time: "13:00 - 16:00" },
    { name: "ห้องถ่ายภาพ", status: "ว่าง", time: "10:00 - 14:00" },
    { name: "ห้องถ่ายภาพ", status: "ไม่ว่าง", time: "15:00 - 18:00" },
  ];

  return (
    <div className="min-h-screen bg-[#1a120b] text-white p-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-6 text-[#d6b48a]">
          ตารางห้องว่าง
        </h1>

        {/* ปุ่มกลับ */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => router.push("/dashboard")}
            className="bg-[#3a2618] hover:bg-[#4a3222] text-[#d6b48a] px-6 py-2 rounded-full transition"
          >
            ← กลับ Dashboard
          </button>
        </div>

        {/* ตาราง */}
        <div className="bg-[#2b1d14] rounded-2xl overflow-hidden shadow-lg">
          <table className="w-full text-left">
            <thead className="bg-[#3a2618] text-[#d6b48a]">
              <tr>
                <th className="p-4">ห้อง</th>
                <th className="p-4">ช่วงเวลา</th>
                <th className="p-4">สถานะ</th>
              </tr>
            </thead>

            <tbody>
              {rooms.map((room, index) => (
                <tr
                  key={index}
                  className="border-t border-[#3a2618]"
                >
                  <td className="p-4">{room.name}</td>
                  <td className="p-4">{room.time}</td>
                  <td
                    className={`p-4 font-semibold ${
                      room.status === "ว่าง"
                        ? "text-[#d6b48a]"
                        : "text-gray-400"
                    }`}
                  >
                    {room.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}