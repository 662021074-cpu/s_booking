"use client";

import { useSearchParams } from "next/navigation";

export default function PaymentPage() {
  const searchParams = useSearchParams();

  const room = searchParams.get("room");
  const date = searchParams.get("date");
  const time = searchParams.get("time");
  const price = searchParams.get("price");

  return (
    <div className="min-h-screen bg-[#1a120b] text-white flex items-center justify-center p-10">
      <div className="bg-[#2b1d14] p-10 rounded-2xl w-full max-w-xl text-center">

        <h1 className="text-3xl font-bold mb-6">
          หน้าชำระเงิน
        </h1>

        <div className="text-left space-y-2 mb-6">
          <p>ห้อง: {room}</p>
          <p>วันที่: {date}</p>
          <p>เวลา: {time}</p>
          <p className="font-bold text-lg">
            จำนวนเงิน: {Number(price).toLocaleString()} บาท
          </p>
        </div>

        <button
          onClick={() => alert("ชำระเงินสำเร็จ ✅")}
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg w-full"
        >
          ยืนยันการชำระเงิน
        </button>

      </div>
    </div>
  );
}