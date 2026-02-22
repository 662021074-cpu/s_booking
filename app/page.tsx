"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [date, setDate] = useState("");

  useEffect(() => {
    fetch("/api/rooms")
      .then((res) => res.json())
      .then((data) => setRooms(data));
  }, []);

  const bookRoom = async (roomId: number) => {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        roomId,
        userName: "Student",
        bookingDate: date,
      }),
    });

    if (res.ok) {
      alert("จองสำเร็จ");
    } else {
      alert("วันนั้นถูกจองแล้ว");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🎵 ระบบจองห้องสตูดิโอ</h1>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      {rooms.map((room: any) => (
        <div key={room.id} style={{ border: "1px solid gray", padding: 10, margin: 10 }}>
          <h3>{room.name}</h3>
          <p>ราคา: {room.price} บาท</p>
          <p>ความจุ: {room.capacity} คน</p>
          <button onClick={() => bookRoom(room.id)}>จองห้องนี้</button>
        </div>
      ))}
    </div>
  );
}