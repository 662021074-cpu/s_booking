"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    // ตรวจสอบรหัสผ่านตรงกัน
    if (password !== confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    // ตรวจสอบความยาวรหัสผ่าน
    if (password.length < 6) {
      setError("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
      return;
    }

    // ตรวจสอบเบอร์โทรเป็นตัวเลข
    if (!/^[0-9]+$/.test(phone)) {
      setError("เบอร์โทรต้องเป็นตัวเลขเท่านั้น");
      return;
    }

    // ถ้าผ่านทุกอย่าง
    setError("");
    setSuccess(true);
  };

  return (
    <main className="min-h-screen bg-[#2b1d14] text-[#f5e6d3] flex items-center justify-center px-6 py-20">

      <div className="w-full max-w-lg bg-[#3a2a1f] p-10 rounded-3xl shadow-2xl border border-[#4a3729]">

        <h2 className="text-2xl mb-6 text-center text-[#d6b48a]">
          สมัครสมาชิก
        </h2>

        {!success ? (
          <form onSubmit={handleRegister} className="space-y-5">

            <div>
              <label className="text-sm text-[#cbb9a6]">ชื่อผู้ใช้</label>
              <input
                type="text"
                className="w-full mt-1 p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729] focus:border-[#d6b48a] focus:outline-none"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm text-[#cbb9a6]">ชื่อ-นามสกุล</label>
              <input
                type="text"
                className="w-full mt-1 p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729] focus:border-[#d6b48a] focus:outline-none"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm text-[#cbb9a6]">เบอร์โทรศัพท์</label>
              <input
                type="text"
                className="w-full mt-1 p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729] focus:border-[#d6b48a] focus:outline-none"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm text-[#cbb9a6]">รหัสผ่าน</label>
              <input
                type="password"
                className="w-full mt-1 p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729] focus:border-[#d6b48a] focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm text-[#cbb9a6]">ยืนยันรหัสผ่าน</label>
              <input
                type="password"
                className="w-full mt-1 p-3 rounded-lg bg-[#2b1d14] border border-[#4a3729] focus:border-[#d6b48a] focus:outline-none"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#d6b48a] text-[#2b1d14] py-3 rounded-full font-medium hover:opacity-80 transition"
            >
              สมัครสมาชิก
            </button>
          </form>
        ) : (
          <div className="text-center space-y-6">
            <p className="text-green-400 text-lg">
              ✅ สมัครสมาชิกสำเร็จแล้ว
            </p>
            <Link
              href="/login"
              className="inline-block bg-[#d6b48a] text-[#2b1d14] px-6 py-3 rounded-full hover:opacity-80 transition"
            >
              ไปหน้าเข้าสู่ระบบ
            </Link>
          </div>
        )}

        {!success && (
          <div className="text-center mt-6 text-sm text-[#cbb9a6]">
            มีบัญชีแล้ว?{" "}
            <Link
              href="/login"
              className="text-[#d6b48a] hover:underline"
            >
              เข้าสู่ระบบ
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}