import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { cookies } from "next/headers";

// ✅ GET: List
export async function GET() {
  const cookieStore = cookies();
  const userId = cookieStore.get("userId")?.value;

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const bookings = await prisma.booking.findMany({
    where: { userId: Number(userId) },
    include: { room: true, user: true },
  });

  return NextResponse.json(bookings);
}

// ✅ POST: Create booking
export async function POST(req: Request) {
  const cookieStore = cookies();
  const userId = cookieStore.get("userId")?.value;

  console.log("🍪 COOKIE USER ID:", userId);

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { roomId, date, time, price, slipUrl } = body;

  if (!roomId || !date || !time || !price) {
    return NextResponse.json(
      { message: "Missing required fields" },
      { status: 400 }
    );
  }

  const booking = await prisma.booking.create({
    data: {
      roomId: Number(roomId),
      userId: Number(userId), // 🔐 ownership
      date: new Date(date),
      time,
      price: Number(price),
      slipUrl: slipUrl || null,
    },
    include: { room: true, user: true },
  });

  return NextResponse.json(booking, { status: 201 });
}