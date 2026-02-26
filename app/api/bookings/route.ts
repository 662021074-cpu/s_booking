import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { roomId, userType, date, time, price, slipUrl } = body;

    // ✅ ตรวจสอบข้อมูล
    if (!roomId || !userType || !date || !time || !price) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        roomId: Number(roomId),
        userType,
        date: new Date(date),
        time,
        price: Number(price),
        slipUrl: slipUrl || null,
      },
      include: {
        room: true,
      },
    });

    return NextResponse.json(booking, { status: 201 });

  } catch (error) {
    console.error("BOOKING ERROR:", error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}