"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    if (password !== confirmPassword) {
      alert("รหัสผ่านไม่ตรงกัน");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Register failed");
      }

      alert("สมัครสมาชิกสำเร็จ 🎉");
      router.push("/login");

    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาด");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#2b1d14] flex items-center justify-center text-white">
      <div className="bg-[#3a2a1f] p-10 rounded-2xl w-full max-w-md space-y-6 shadow-xl">

        <h1 className="text-3xl font-bold text-center">สมัครสมาชิก</h1>

        <div>
          <label className="block mb-2">ชื่อ</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded bg-[#2b1d14]"
          />
        </div>

        <div>
          <label className="block mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded bg-[#2b1d14]"
          />
        </div>

        <div>
          <label className="block mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded bg-[#2b1d14]"
          />
        </div>

        <div>
          <label className="block mb-2">ยืนยัน Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-3 rounded bg-[#2b1d14]"
          />
        </div>

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-[#d6b48a] text-black py-3 rounded-full font-semibold hover:opacity-80 transition"
        >
          {loading ? "กำลังสมัคร..." : "สมัครสมาชิก"}
        </button>

        <p className="text-sm text-center text-[#cbb9a6]">
          มีบัญชีแล้ว?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-[#d6b48a] cursor-pointer hover:underline"
          >
            เข้าสู่ระบบ
          </span>
        </p>

      </div>
    </main>
  );
}