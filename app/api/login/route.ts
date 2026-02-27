import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  if (body.email === "admin@gmail.com" && body.password === "1234") {
    return NextResponse.json({ message: "Login success" });
  }

  return NextResponse.json(
    { message: "Invalid credentials" },
    { status: 401 }
  );
}