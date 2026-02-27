"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // กัน refresh หน้า

    if (!email || !password) {
      alert("กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      alert("เข้าสู่ระบบสำเร็จ 🎉");

      // ✅ เคลียร์ค่า input
      setEmail("");
      setPassword("");

      // ไปหน้า Dashboard
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#2b1d14] flex items-center justify-center text-white">
      <div className="bg-[#3a2a1f] p-10 rounded-2xl w-full max-w-md space-y-6 shadow-xl">
        <h1 className="text-3xl font-bold text-center">Login</h1>

        {/* ✅ เพิ่ม form + ปิด autocomplete */}
        <form onSubmit={handleLogin} autoComplete="off" className="space-y-6">

          {/* Email */}
          <div>
            <label className="block mb-2">Email</label>
            <input
              type="email"
              name="email"
              autoComplete="off"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded bg-[#2b1d14]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2">Password</label>
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded bg-[#2b1d14]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#d6b48a] text-black py-3 rounded-full font-semibold hover:opacity-80 transition"
          >
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>

        </form>
      </div>
    </main>
  );
}