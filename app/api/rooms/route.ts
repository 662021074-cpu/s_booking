import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET
export async function GET() {
  try {
    const rooms = await prisma.room.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json(rooms);
  } catch (error) {
    return NextResponse.json(
      { message: "ไม่สามารถดึงข้อมูลห้องได้" },
      { status: 500 }
    );
  }
}

// POST
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.name || !body.price || !body.capacity) {
      return NextResponse.json(
        { message: "กรุณากรอกข้อมูลให้ครบ" },
        { status: 400 }
      );
    }

    const room = await prisma.room.create({
      data: {
        name: body.name,
        price: body.price,
        capacity: body.capacity,
      },
    });

    return NextResponse.json(room);
  } catch (error) {
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาด" },
      { status: 500 }
    );
  }
}