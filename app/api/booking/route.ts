import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const booking = await prisma.booking.create({
      data: {
        roomId: body.roomId,
        userName: body.userName,
        bookingDate: new Date(body.bookingDate),
      },
    });

    return NextResponse.json(booking);
  } catch (error) {
    return NextResponse.json(
      { message: "วันนั้นถูกจองแล้ว" },
      { status: 400 }
    );
  }
}