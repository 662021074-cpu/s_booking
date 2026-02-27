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

    if (!name || !price || !capacity) {
      return Response.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const room = await prisma.room.create({
      data: {
        name,
        price: Number(price),
        capacity: Number(capacity),
      },
    });

    return Response.json(room, { status: 201 });

  } catch (error) {
    console.error("ROOM ERROR:", error);
    return Response.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}