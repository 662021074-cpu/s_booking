"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // ดึง users ทั้งหมด
    const storedUsers = localStorage.getItem("users");

    if (!storedUsers) {
      setError("ยังไม่มีบัญชีผู้ใช้ กรุณาสมัครสมาชิกก่อน");
      return;
    }

    const users = JSON.parse(storedUsers);

    // ค้นหาผู้ใช้
    const foundUser = users.find(
      (user: any) =>
        user.username === username && user.password === password
    );

    if (!foundUser) {
      setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      return;
    }

    // บันทึก session ผู้ใช้ปัจจุบัน
    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    // ไปหน้า dashboard
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-[#2b1d14] text-[#f5e6d3] grid md:grid-cols-2">
      
      {/* LEFT SIDE */}
      <div className="flex flex-col justify-center px-12 py-20 border-r border-[#3a2a1f]">
        <h1 className="text-4xl font-light mb-6">
          Studio Booking System
        </h1>

        <p className="text-[#d6b48a] mb-10 text-lg">
          ระบบจองห้องบันทึกเสียงออนไลน์ สำหรับสตูดิโอมืออาชีพ
        </p>

        <div className="space-y-6 text-[#cbb9a6]">
          <div>
            <h3 className="text-[#d6b48a] text-lg mb-1">
              🎵 ห้องบันทึกเสียงมาตรฐานมืออาชีพ
            </h3>
            <p className="text-sm">
              รองรับงานบันทึกเสียงเพลง, พากย์เสียง, Podcast และ Production เต็มรูปแบบ
            </p>
          </div>

          <div>
            <h3 className="text-[#d6b48a] text-lg mb-1">
              📅 ระบบจัดการตารางจองอัตโนมัติ
            </h3>
            <p className="text-sm">
              ตรวจสอบวันเวลาว่างแบบเรียลไทม์ ลดความซ้ำซ้อนของการจอง
            </p>
          </div>

          <div>
            <h3 className="text-[#d6b48a] text-lg mb-1">
              📊 จัดการประวัติการจอง
            </h3>
            <p className="text-sm">
              ผู้ใช้งานสามารถดูและยกเลิกการจองผ่าน Dashboard ส่วนตัวได้
            </p>
          </div>

          <div className="pt-4 border-t border-[#3a2a1f] text-sm">
            <p>⏰ เวลาเปิดบริการ: 09:00 - 22:00 น.</p>
            <p>📍 ที่ตั้ง: Nakhonsitammarat, Thailand</p>
            <p>📞 ติดต่อ: 02-123-4567</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - LOGIN */}
      <div className="flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md bg-[#3a2a1f] p-10 rounded-3xl shadow-2xl border border-[#4a3729]">
          
          <h2 className="text-2xl mb-6 text-center text-[#d6b48a]">
            เข้าสู่ระบบ
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-sm text-[#cbb9a6]">
                ชื่อผู้ใช้
              </label>
              <input
                type="text"
                className="w-full mt-1 p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729] focus:border-[#d6b48a] focus:outline-none"
                placeholder="กรอกชื่อผู้ใช้"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm text-[#cbb9a6]">
                รหัสผ่าน
              </label>
              <input
                type="password"
                className="w-full mt-1 p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729] focus:border-[#d6b48a] focus:outline-none"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#d6b48a] text-[#2b1d14] py-3 rounded-full font-medium hover:opacity-80 transition"
            >
              เข้าสู่ระบบ
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-[#cbb9a6]">
            ยังไม่มีบัญชี?{" "}
            <Link
              href="/register"
              className="text-[#d6b48a] hover:underline"
            >
              สมัครสมาชิก
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}