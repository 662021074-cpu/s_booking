"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function DashboardPage() {
  const [room, setRoom] = useState("ห้องบันทึกเสียง");
  const [userType, setUserType] = useState<"internal" | "external">("internal");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [slipPreview, setSlipPreview] = useState<string | null>(null);

  const pricePerHour = userType === "internal" ? 0 : 800;

  const handleConfirmBooking = async () => {
    if (!date || !time) {
      alert("กรุณาเลือกวันที่และเวลา");
      return;
    }

    if (userType === "external" && !slipPreview) {
      alert("กรุณาอัปโหลดสลิปก่อนยืนยัน");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomId: room === "ห้องบันทึกเสียง" ? 1 : 2,
          user_type: userType,
          date,
          time,
          price: pricePerHour,
          slip_url: slipPreview,
        }),
      });

      if (!response.ok) {
        throw new Error("Booking failed");
      }

      setStep("success");
    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาดในการจอง");
    }

    setLoading(false);
  };

  const resetForm = () => {
    setDate("");
    setTime("");
    setSlipPreview(null);
    setStep("form");
  };

  return (
    <div className="min-h-screen bg-[#1a120b] text-[#f5e6d3] p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Dashboard</h1>

        {step === "form" && (
          <div className="bg-[#2b1d14] p-6 rounded-2xl shadow-lg">

            {/* เลือกห้อง + ประเภทผู้ใช้ */}
            <div className="flex gap-4 mb-4">
              <select
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="bg-[#1a120b] px-4 py-2 rounded-lg"
              >
                <option value="ห้องบันทึกเสียง">🎙 ห้องบันทึกเสียง</option>
                <option value="ห้องถ่ายภาพ">📸 ห้องถ่ายภาพ</option>
              </select>

              <select
                value={userType}
                onChange={(e) =>
                  setUserType(e.target.value as "internal" | "external")
                }
                className="bg-[#1a120b] px-4 py-2 rounded-lg"
              >
                <option value="internal">ภายใน (ฟรี)</option>
                <option value="external">ภายนอก (800 บาท)</option>
              </select>
            </div>

            {/* วันที่ + เวลา */}
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-[#1a120b] px-4 py-2 rounded-lg mb-4 block"
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="bg-[#1a120b] px-4 py-2 rounded-lg mb-4 block"
            />

            {/* QR สำหรับลูกค้าภายนอก */}
            {userType === "external" && (
              <div className="bg-[#1a120b] p-4 rounded-xl mb-4 text-center">
                <h3 className="text-lg mb-2">ชำระเงินผ่าน QR Code</h3>

                <div className="bg-white p-3 inline-block rounded-lg">
                  <QRCodeCanvas
                    value={`ชำระเงิน ${pricePerHour} บาท ไปยัง 0812345678`}
                    size={180}
                  />
                </div>

                <p className="mt-2 text-yellow-300">
                  ยอดชำระ: {pricePerHour} บาท
                </p>

                <p className="text-sm text-gray-400">
                  พร้อมเพย์: 0812345678
                </p>

                {/* อัปโหลดสลิป */}
                <div className="mt-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSlipPreview(URL.createObjectURL(file));
                      }
                    }}
                  />

                  {slipPreview && (
                    <img
                      src={slipPreview}
                      alt="slip"
                      className="mt-3 w-40 mx-auto rounded-lg"
                    />
                  )}
                </div>
              </div>
            )}

            {/* ปุ่มยืนยัน */}
            <button
              onClick={handleConfirmBooking}
              disabled={loading}
              className="bg-[#d6b48a] text-black px-6 py-2 rounded-full"
            >
              {loading ? "กำลังบันทึก..." : "ยืนยันการจอง"}
            </button>
          </div>
        )}

        {step === "success" && (
          <div className="bg-[#2b1d14] p-6 rounded-2xl text-center">
            <h2 className="text-2xl text-green-400 mb-3">
              ✅ จองสำเร็จ
            </h2>
            <p>{room}</p>
            <p>{date} เวลา {time}</p>

            <button
              onClick={resetForm}
              className="mt-4 bg-[#d6b48a] text-black px-6 py-2 rounded-full"
            >
              จองใหม่
            </button>
          </div>
        )}
      </div>
    </div>
  );
}