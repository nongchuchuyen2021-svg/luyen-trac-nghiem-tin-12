import { NextResponse } from "next/server";

// Đấu trường trực tuyến nhiều máy (mã PIN) đã được gỡ khỏi web.
export const dynamic = "force-dynamic";

export function POST() {
  return NextResponse.json({ ok: false, error: "Tính năng đã ngừng hoạt động." }, { status: 404 });
}
