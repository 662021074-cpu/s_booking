import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

async function checkAuthAndOwnership(id: number) {
  const session = await getServerSession(authOptions);
  if (!session) return { error: 401 };

  const booking = await prisma.booking.findUnique({ where: { id } });
  if (!booking) return { error: 404 };

  const role = (session.user as any).role;
  const userId = Number((session.user as any).id);

  if (role !== "admin" && booking.userId !== userId) {
    return { error: 403 };
  }

  return { booking, session };
}

// ✅ GET by id
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (isNaN(id))
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });

  const result = await checkAuthAndOwnership(id);
  if (result.error === 401)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  if (result.error === 403)
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  if (result.error === 404)
    return NextResponse.json({ message: "Not found" }, { status: 404 });

  return NextResponse.json(result.booking);
}

// ✅ PUT
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (isNaN(id))
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });

  const result = await checkAuthAndOwnership(id);
  if (result.error)
    return NextResponse.json(
      { message: "Unauthorized or Forbidden" },
      { status: result.error }
    );

  const body = await req.json();

  const updated = await prisma.booking.update({
    where: { id },
    data: {
      ...(body.roomId && { roomId: Number(body.roomId) }),
      ...(body.date && { date: new Date(body.date) }),
      ...(body.time && { time: body.time }),
      ...(body.price && { price: Number(body.price) }),
      ...(body.slipUrl !== undefined && { slipUrl: body.slipUrl }),
    },
  });

  return NextResponse.json(updated);
}

// ✅ DELETE
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (isNaN(id))
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });

  const result = await checkAuthAndOwnership(id);
  if (result.error)
    return NextResponse.json(
      { message: "Unauthorized or Forbidden" },
      { status: result.error }
    );

  await prisma.booking.delete({ where: { id } });

  return NextResponse.json({ message: "Deleted successfully" });
}