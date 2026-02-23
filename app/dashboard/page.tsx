"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const [room, setRoom] = useState("ห้องบันทึกเสียง");
  const [userType, setUserType] = useState("internal");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [slip, setSlip] = useState<File | null>(null);
  const [step, setStep] = useState<"form" | "success">("form");

  const pricePerHour = userType === "internal" ? 0 : 800;

  const handleConfirmBooking = () => {
    if (!date || !time) {
      alert("กรุณาเลือกวันที่และเวลา");
      return;
    }

    if (userType === "external" && !slip) {
      alert("กรุณาแนบสลิปการชำระเงิน");
      return;
    }

    setStep("success");
  };

  return (
    <div className="min-h-screen bg-[#1a120b] text-[#f5e6d3] p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-6">
          Dashboard
        </h1>

        {/* ปุ่มเมนู */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => router.push("/")}
            className="bg-[#d6b48a] hover:bg-[#c5a176] text-[#2b1d14] px-6 py-2 rounded-full transition"
          >
            กลับหน้าหลัก
          </button>

          <button
            onClick={() => router.push("/dashboard/history")}
            className="bg-[#d6b48a] hover:bg-[#c5a176] text-[#2b1d14] px-6 py-2 rounded-full transition"
          >
            ดูประวัติการจอง
          </button>

          <button
            onClick={() => router.push("/dashboard/availability")}
            className="bg-[#d6b48a] hover:bg-[#c5a176] text-[#2b1d14] px-6 py-2 rounded-full transition"
          >
            ตารางห้องว่าง
          </button>
        </div>

        {/* รายละเอียดห้อง */}
        <div className="bg-[#2b1d14] p-6 rounded-2xl mb-8 shadow-lg">
          <h2 className="text-2xl mb-4">รายละเอียดห้อง</h2>

          <div className="flex flex-wrap gap-4 mb-4">
            <select
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="bg-[#1a120b] px-4 py-2 rounded-lg text-white"
            >
              <option value="ห้องบันทึกเสียง">🎙 ห้องบันทึกเสียง</option>
              <option value="ห้องถ่ายภาพ">📸 ห้องถ่ายภาพ</option>
            </select>

            <select
              value={userType}
              onChange={(e) => {
                setUserType(e.target.value);
                setSlip(null); // รีเซ็ตสลิปเมื่อเปลี่ยนประเภท
              }}
              className="bg-[#1a120b] px-4 py-2 rounded-lg text-white"
            >
              <option value="internal">นิสิต / บุคลากรภายใน (ฟรี)</option>
              <option value="external">บุคคลภายนอก (800 บาท/ชม.)</option>
            </select>
          </div>

          <p className="text-[#d6b48a] text-lg">
            ราคา {pricePerHour.toLocaleString()} บาท / ชั่วโมง
          </p>
        </div>

        {/* ฟอร์มจอง */}
        {step === "form" && (
          <div className="bg-[#2b1d14] p-6 rounded-2xl shadow-lg">

            <h2 className="text-2xl mb-4">จองห้อง</h2>

            <div className="flex flex-wrap gap-4 mb-6">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-[#1a120b] px-4 py-2 rounded-lg text-white"
              />

              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="bg-[#1a120b] px-4 py-2 rounded-lg text-white"
              />
            </div>

            {/* แสดง QR และแนบสลิปเฉพาะบุคคลภายนอก */}
            {userType === "external" && (
              <div className="bg-[#1a120b] p-6 rounded-xl mb-6 text-center">

                <h3 className="text-xl mb-4 text-[#d6b48a]">
                  ชำระเงินผ่าน QR Code
                </h3>

                {/* ใส่ไฟล์ qr.png ใน public */}
                <img
                  src="/qr.png"
                  alt="QR Payment"
                  className="w-48 mx-auto mb-4 rounded-lg"
                />

                <p className="mb-4">
                  จำนวนเงินที่ต้องชำระ: {pricePerHour.toLocaleString()} บาท
                </p>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setSlip(e.target.files ? e.target.files[0] : null)
                  }
                  className="bg-[#2b1d14] p-2 rounded-lg w-full"
                />

                {slip && (
                  <p className="mt-2 text-green-400">
                    แนบสลิปแล้ว: {slip.name}
                  </p>
                )}

              </div>
            )}

            <button
              onClick={handleConfirmBooking}
              className="bg-[#d6b48a] hover:bg-[#c5a176] text-[#2b1d14] px-6 py-2 rounded-full transition"
            >
              ยืนยันการจอง
            </button>

          </div>
        )}

        {/* แสดงผลสำเร็จ */}
        {step === "success" && (
          <div className="bg-[#2b1d14] p-6 rounded-2xl shadow-lg text-center">
            <h2 className="text-[#d6b48a] text-2xl mb-3">
              ✅ จองสำเร็จ
            </h2>

            <p>{room}</p>
            <p>วันที่ {date} เวลา {time}</p>
            <p className="mt-2">
              ประเภทผู้ใช้: {userType === "internal"
                ? "นิสิต/บุคลากรภายใน"
                : "บุคคลภายนอก"}
            </p>

            <p className="mt-2 text-[#d6b48a]">
              ค่าใช้จ่ายรวม: {pricePerHour.toLocaleString()} บาท
            </p>

            {userType === "external" && slip && (
              <p className="mt-2 text-green-400">
                ส่งสลิปเรียบร้อยแล้ว
              </p>
            )}

            <button
              onClick={() => setStep("form")}
              className="mt-6 bg-[#d6b48a] hover:bg-[#c5a176] text-[#2b1d14] px-6 py-2 rounded-full transition"
            >
              จองใหม่
            </button>
          </div>
        )}

      </div>
    </div>
  );
}