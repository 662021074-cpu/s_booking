"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#2b1d14] text-[#f5e6d3]">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-[#3a2a1f]">
        <h1 className="text-2xl font-semibold tracking-wide">
          Studio Booking
        </h1>
        <div className="space-x-6 text-sm">
          <button
            onClick={() => router.push("/login")}
            className="hover:text-[#d6b48a] transition"
          >
            เข้าสู่ระบบ
          </button>

          <button
            onClick={() => router.push("/login")}
            className="border border-[#d6b48a] px-4 py-1 rounded hover:bg-[#d6b48a] hover:text-[#2b1d14] transition"
          >
            สมัครสมาชิก
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-6">
        <h2 className="text-5xl font-light mb-6 leading-tight">
          ระบบจองห้องสตูดิโอ
          <br />
          <span className="text-[#d6b48a] font-medium">
            เรียบหรู สะดวก ทันสมัย
          </span>
        </h2>

        <p className="max-w-2xl text-[#cbb9a6] mb-10 text-lg">
          จองห้องถ่ายภาพวิดิโอและห้องบันทึกเสียงได้ง่าย ๆ ตรวจสอบเวลาว่างแบบเรียลไทม์ และจัดการทุกอย่างผ่านระบบออนไลน์
        </p>

        <button
          onClick={() => router.push("/login")}
          className="bg-[#d6b48a] text-[#2b1d14] px-8 py-3 rounded-full text-lg tracking-wide hover:opacity-80 transition shadow-lg"
        >
          เริ่มจองห้อง
        </button>
      </section>

      {/* Feature Section */}
      <section className="grid md:grid-cols-3 gap-10 px-16 pb-24">
        <div className="bg-[#3a2a1f] p-8 rounded-2xl shadow-xl hover:scale-105 transition">
          <h3 className="text-xl mb-3 text-[#d6b48a]">
            ตารางห้องว่าง
          </h3>
          <p className="text-[#cbb9a6] text-sm">
            ดูสถานะห้องแบบเรียลไทม์ เลือกวันและเวลาที่ต้องการได้ทันที
          </p>
        </div>

        <div className="bg-[#3a2a1f] p-8 rounded-2xl shadow-xl hover:scale-105 transition">
          <h3 className="text-xl mb-3 text-[#d6b48a]">
            ระบบชำระเงิน
          </h3>
          <p className="text-[#cbb9a6] text-sm">
            รองรับการชำระเงินที่ปลอดภัยและสะดวกสบาย
          </p>
        </div>

        <div className="bg-[#3a2a1f] p-8 rounded-2xl shadow-xl hover:scale-105 transition">
          <h3 className="text-xl mb-3 text-[#d6b48a]">
            จัดการง่าย
          </h3>
          <p className="text-[#cbb9a6] text-sm">
            ผู้ดูแลสามารถจัดการห้อง ตาราง และดูรายงานได้อย่างครบถ้วน
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#3a2a1f] text-center py-6 text-sm text-[#a38f7b]">
        © 2026 Studio Booking System
      </footer>
    </main>
  );
}