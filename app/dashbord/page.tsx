"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");

    if (!storedUser) {
      router.push("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    router.push("/login");
  };

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#2b1d14] text-[#f5e6d3] flex flex-col items-center justify-center space-y-6">
      <h1 className="text-3xl text-[#d6b48a]">
        ยินดีต้อนรับ, {user.fullname}
      </h1>

      <p>Username: {user.username}</p>
      <p>เบอร์โทร: {user.phone}</p>

      <button
        onClick={handleLogout}
        className="bg-red-500 px-6 py-3 rounded-full hover:opacity-80"
      >
        ออกจากระบบ
      </button>
    </main>
  );
}