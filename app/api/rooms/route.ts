import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET: ดึงรายการห้องทั้งหมด
export async function GET() {
  try {
    const rooms = await prisma.room.findMany({
      orderBy: {
        id: "desc",
      },
    });

    return NextResponse.json(rooms);
  } catch (error) {
    return NextResponse.json(
      { message: "ไม่สามารถดึงข้อมูลห้องได้" },
      { status: 500 }
    );
  }
}

// POST: เพิ่มห้องใหม่
export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ตรวจสอบข้อมูลเบื้องต้น
    if (!body.name || !body.price || !body.capacity) {
      return NextResponse.json(
        { message: "กรุณากรอกข้อมูลให้ครบ" },
        { status: 400 }
      );
    }

  const rooms = await prisma.room.findMany({
      data: {
        name: body.name,
        price: Number(body.price),
        capacity: Number(body.capacity),
      },
    });

    return NextResponse.json(room, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "เกิดข้อผิดพลาดในการสร้างห้อง" },
      { status: 500 }
    );
  }
}