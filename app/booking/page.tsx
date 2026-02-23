"use client";

import { useState } from "react";
import Link from "next/link";

export default function BookingPage() {
  const [room, setRoom] = useState("");
  const [time, setTime] = useState("");

  const pricePerSlot = 1500;

  const isFormComplete = room && time;

  return (
    <div className="min-h-screen bg-[#1a120b] text-white p-10">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold mb-8 text-center">
          ระบบจองห้องสตูดิโอ
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* เลือกห้อง */}
          <div className="bg-[#2b1d14] p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">
              เลือกห้อง
            </h2>

            <div className="space-y-4">
              <button
                onClick={() => setRoom("ห้องถ่ายภาพ")}
                className={`w-full py-3 rounded-lg ${
                  room === "ห้องถ่ายภาพ"
                    ? "bg-[#d6b48a] text-black"
                    : "bg-gray-700"
                }`}
              >
                📸 ห้องถ่ายภาพ
              </button>

              <button
                onClick={() => setRoom("ห้องบันทึกเสียง")}
                className={`w-full py-3 rounded-lg ${
                  room === "ห้องบันทึกเสียง"
                    ? "bg-[#d6b48a] text-black"
                    : "bg-gray-700"
                }`}
              >
                🎙 ห้องบันทึกเสียง
              </button>
            </div>
          </div>

          {/* เลือกช่วงเวลา */}
          <div className="bg-[#2b1d14] p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">
              เลือกช่วงเวลา
            </h2>

            <div className="space-y-3">
              {[
                "08:00 - 10:00",
                "10:00 - 12:00",
                "13:00 - 15:00",
                "15:00 - 17:00",
              ].map((slot) => (
                <button
                  key={slot}
                  onClick={() => setTime(slot)}
                  className={`w-full py-2 rounded-lg ${
                    time === slot
                      ? "bg-[#d6b48a] text-black"
                      : "bg-gray-700"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* สรุปการจอง */}
        {isFormComplete && (
          <div className="mt-10 bg-[#2b1d14] p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">
              สรุปรายการจอง
            </h2>

            <p>ห้อง: {room}</p>
            <p>เวลา: {time}</p>
            <p className="mt-2 font-bold">
              ราคา: {pricePerSlot.toLocaleString()} บาท
            </p>

            <Link
              href="/payment"
              className="inline-block mt-6 bg-[#d6b48a] text-black px-6 py-3 rounded-lg"
            >
              ไปหน้าชำระเงิน
            </Link>
          </div>
        )}

        <p className="text-center mt-12 text-gray-400 text-sm">
          © 2026 Studio Booking System
        </p>

      </div>
    </div>
  );
}