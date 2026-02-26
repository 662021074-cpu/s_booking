import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const rooms = await prisma.room.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json(rooms, { status: 200 });
  } catch (error) {
    console.error("GET ROOMS ERROR:", error);

    return NextResponse.json(
      { message: "ไม่สามารถดึงข้อมูลห้องได้" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, price, capacity } = body;

   
    if (!name || price == null || capacity == null) {
      return NextResponse.json(
        { message: "กรอกข้อมูลไม่ครบ" },
        { status: 400 }
      );
    }

    const room = await prisma.room.create({
      data: {
        name: String(name),
      },
    });

    return NextResponse.json(room, { status: 201 });

  } catch (error) {
    console.error("CREATE ROOM ERROR:", error);

    return NextResponse.json(
      { message: "เกิดข้อผิดพลาด" },
      { status: 500 }
    );
  }
}