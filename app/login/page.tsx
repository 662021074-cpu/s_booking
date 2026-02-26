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

    const storedUsers = localStorage.getItem("users");

    if (!storedUsers) {
      setError("ยังไม่มีบัญชีผู้ใช้ กรุณาสมัครสมาชิกก่อน");
      return;
    }

    const users = JSON.parse(storedUsers);

    const foundUser = users.find(
      (user: any) =>
        user.username === username && user.password === password
    );

    if (!foundUser) {
      setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-[#2b1d14] text-[#f5e6d3] flex items-center justify-center px-6">
      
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
    </main>
  );
}