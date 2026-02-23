"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [roomType, setRoomType] = useState("ห้องถ่ายภาพ");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔐 ตรวจสอบการ Login
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");

    if (!storedUser) {
      router.replace("/"); // ถ้าไม่มี user กลับหน้าหลัก
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);

    const storedBookings = localStorage.getItem("bookings");
    if (storedBookings) {
      const allBookings = JSON.parse(storedBookings);
      const userBookings = allBookings.filter(
        (b: any) => b.username === parsedUser.username
      );
      setBookings(userBookings);
    }

    setLoading(false);
  }, [router]);

  // 📌 จองห้อง
  const handleBooking = () => {
    if (!date || !time) {
      alert("กรุณาเลือกวันและเวลา");
      return;
    }

    if (!user) return;

    const newBooking = {
      username: user.username,
      roomType,
      date,
      time,
    };

    const storedBookings = localStorage.getItem("bookings");
    const allBookings = storedBookings ? JSON.parse(storedBookings) : [];

    allBookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(allBookings));

    setBookings([...bookings, newBooking]);
    alert("จองสำเร็จ 🎉");

    // รีเซ็ตเวลา
    setDate("");
    setTime("");
  };

  // 🚪 ออกจากระบบ
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    router.replace("/"); // กลับหน้าหลัก
  };

  if (loading) return null;

  return (
    <main className="min-h-screen bg-[#2b1d14] text-[#f5e6d3] p-10 space-y-10">
      
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl text-[#d6b48a]">
          ยินดีต้อนรับ, {user?.fullname}
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-5 py-2 rounded-full"
        >
          ออกจากระบบ
        </button>
      </div>

      {/* ROOM DETAILS */}
      <div className="bg-[#3a2a1f] p-6 rounded-2xl space-y-6">
        <h2 className="text-xl text-[#d6b48a]">รายละเอียดห้อง</h2>

        <select
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
          className="p-3 bg-[#2b1d14] rounded-lg"
        >
          <option>ห้องถ่ายภาพ</option>
          <option>ห้องบันทึกเสียง</option>
        </select>

        {roomType === "ห้องถ่ายภาพ" && (
          <div className="space-y-2">
            <p>📸 ห้องถ่ายภาพสตูดิโอขนาดใหญ่</p>
            <p>💡 ไฟ Studio ครบชุด Softbox / Ring Light</p>
            <p>🎨 ฉากหลัง 5 สี</p>
            <p>💰 ราคา นิสิต 50 บาท | บุคคลทั่วไป 800 บาท / ชั่วโมง</p>
          </div>
        )}

        {roomType === "ห้องบันทึกเสียง" && (
          <div className="space-y-2">
            <p>🎙️ ห้องบันทึกเสียงมาตรฐานมืออาชีพ</p>
            <p>🎧 ไมค์ Condenser + Audio Interface</p>
            <p>🔇 ห้องเก็บเสียง Acoustic</p>
            <p>💰 ราคา นิสิต 100 บาท | บุคคลทั่วไป 1500 บาท / ชั่วโมง</p>
          </div>
        )}
      </div>

      {/* BOOKING FORM */}
      <div className="bg-[#3a2a1f] p-6 rounded-2xl space-y-4">
        <h2 className="text-xl text-[#d6b48a]">จองห้อง</h2>

        <input
          type="date"
          className="p-3 bg-[#2b1d14] rounded-lg"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          className="p-3 bg-[#2b1d14] rounded-lg"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          onClick={handleBooking}
          className="bg-[#d6b48a] text-[#2b1d14] px-6 py-3 rounded-full"
        >
          ยืนยันการจอง
        </button>
      </div>

      {/* BOOKING HISTORY */}
      <div className="bg-[#3a2a1f] p-6 rounded-2xl space-y-4">
        <h2 className="text-xl text-[#d6b48a]">ประวัติการจองของคุณ</h2>

        {bookings.length === 0 && <p>ยังไม่มีการจอง</p>}

        {bookings.map((b, index) => (
          <div
            key={index}
            className="border border-[#4a3729] p-4 rounded-lg"
          >
            <p>ประเภทห้อง: {b.roomType}</p>
            <p>วันที่: {b.date}</p>
            <p>เวลา: {b.time}</p>
          </div>
        ))}
      </div>

    </main>
  );
}