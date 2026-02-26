"use client";

import { useState } from "react";

export default function DashboardPage() {
  const [roomId, setRoomId] = useState(1);
  const [userType, setUserType] = useState("ภายใน (ฟรี)");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [price, setPrice] = useState(0);
  const [slipFile, setSlipFile] = useState<File | null>(null);

  const handleConfirmBooking = async () => {
    if (!date || !time) {
      alert("กรุณาเลือกวันที่และเวลา");
      return;
    }

    let slipUrl = "";

    // จำลองการอัปโหลด (ถ้ายังไม่ใช้ Supabase)
    if (slipFile) {
      slipUrl = URL.createObjectURL(slipFile);
    }

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        roomId,
        userType,
        date,
        time,
        price,
        slipUrl,
      }),
    });

    if (!response.ok) {
      alert("จองไม่สำเร็จ");
      return;
    }

    alert("จองสำเร็จ 🎉");
  };

  return (
    <main className="min-h-screen bg-[#2b1d14] text-white p-10">
      <h1 className="text-4xl mb-8">Dashboard</h1>

      <div className="bg-[#3a2a1f] p-8 rounded-2xl w-full max-w-xl space-y-4">

        {/* เลือกห้อง */}
        <select
          value={roomId}
          onChange={(e) => setRoomId(Number(e.target.value))}
          className="w-full p-3 rounded bg-[#2b1d14]"
        >
          <option value={1}>🎙 ห้องบันทึกเสียง</option>
          <option value={2}>📸 ห้องถ่ายภาพ</option>
        </select>

        {/* ประเภท */}
        <select
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          className="w-full p-3 rounded bg-[#2b1d14]"
        >
          <option>ภายใน (ฟรี)</option>
          <option>ภายนอก (มีค่าใช้จ่าย)</option>
        </select>

        {/* วันที่ */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-3 rounded bg-[#2b1d14]"
        />

        {/* เวลา */}
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full p-3 rounded bg-[#2b1d14]"
        />

        {/* อัปโหลดสลิป */}
        <div>
          <label className="block mb-2">แนบสลิปการโอนเงิน</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setSlipFile(e.target.files ? e.target.files[0] : null)
            }
            className="w-full"
          />
        </div>

        <button
          onClick={handleConfirmBooking}
          className="w-full bg-[#d6b48a] text-black py-3 rounded-full"
        >
          ยืนยันการจอง
        </button>

      </div>
    </main>
  );
}