import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const body = await req.json();

  // ✅ กัน space และตัวพิมพ์ใหญ่
  const email = body.email?.trim().toLowerCase();
  const password = body.password;

  console.log("📩 INPUT EMAIL:", email);
  console.log("🔑 INPUT PASSWORD:", password);

  if (!email || !password) {
    return NextResponse.json(
      { message: "Missing email or password" },
      { status: 400 }
    );
  }

  // 🔍 หา user จาก database
  const user = await prisma.user.findUnique({
    where: { email },
  });

  console.log("👤 USER FROM DB:", user);

  if (!user) {
    console.log("❌ USER NOT FOUND");
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  // 🔐 เช็ค password ด้วย bcrypt
  const isValid = await bcrypt.compare(password, user.password);

  console.log("🔐 PASSWORD VALID:", isValid);

  if (!isValid) {
    console.log("❌ PASSWORD NOT MATCH");
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  console.log("✅ LOGIN SUCCESS");

  // ✅ login สำเร็จ + set cookie
  const response = NextResponse.json({
    message: "Login success",
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  });

  // 🍪 เก็บ userId ใน cookie
  response.cookies.set("userId", String(user.id), {
    httpOnly: true,
    path: "/",
  });

  return response;
}