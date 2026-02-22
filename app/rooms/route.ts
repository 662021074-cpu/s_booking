import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const room = await prisma.room.create({
    data: {
      name: body.name,
      price: body.price,
      capacity: body.capacity,
    },
  });

  return NextResponse.json(room);
}

export async function GET() {
  const rooms = await prisma.room.findMany();
  return NextResponse.json(rooms);
}