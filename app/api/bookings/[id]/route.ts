import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

async function checkAuthAndOwnership(id: number) {
  const session = await getServerSession(authOptions);
  if (!session) return { error: 401 };

  const booking = await prisma.booking.findUnique({
    where: { id },
  });

  if (!booking) return { error: 404 };

  const role = (session.user as any).role;
  const userId = Number((session.user as any).id);

  // 🔐 RBAC check
  if (role !== "admin" && booking.userId !== userId) {
    return { error: 403 };
  }

  return { booking };
}

// ✅ GET by id
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
  }

  const result = await checkAuthAndOwnership(id);

  if (result.error === 401)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  if (result.error === 403)
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  if (result.error === 404)
    return NextResponse.json({ message: "Not found" }, { status: 404 });

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { room: true, user: true }, // 👈 include relation
  });

  return NextResponse.json(booking);
}

// ✅ PATCH (Update)
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
  }

  const result = await checkAuthAndOwnership(id);

  if (result.error === 401)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  if (result.error === 403)
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  if (result.error === 404)
    return NextResponse.json({ message: "Not found" }, { status: 404 });

  const body = await req.json();

  const updated = await prisma.booking.update({
    where: { id },
    data: {
      roomId: body.roomId ? Number(body.roomId) : undefined,
      date: body.date ? new Date(body.date) : undefined,
      time: body.time ?? undefined,
      price: body.price ? Number(body.price) : undefined,
      slipUrl:
        body.slipUrl !== undefined ? body.slipUrl : undefined,
    },
    include: { room: true, user: true },
  });

  return NextResponse.json(updated);
}

// ✅ DELETE
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
  }

  const result = await checkAuthAndOwnership(id);

  if (result.error === 401)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  if (result.error === 403)
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  if (result.error === 404)
    return NextResponse.json({ message: "Not found" }, { status: 404 });

  await prisma.booking.delete({ where: { id } });

  return NextResponse.json(
    { message: "Deleted successfully" },
    { status: 200 }
  );
}