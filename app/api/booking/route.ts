import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createBookingSchema, getValidationMessages } from "@/lib/validations";

export async function POST(request: Request) {
  const locale = request.headers.get("x-locale") ?? "en";
  try {
    const json = await request.json();
    const parsed = createBookingSchema(getValidationMessages(locale)).safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const { phone, courseId, branchId } = parsed.data;
    const booking = await prisma.booking.create({
      data: {
        phone,
        courseId: courseId || null,
        branchId: branchId || null,
      },
    });
    return NextResponse.json({ ok: true, id: booking.id });
  } catch (error) {
    console.error("booking error", error);
    return NextResponse.json(
      { ok: false, code: "SERVER", message: getValidationMessages(locale).serverError },
      { status: 500 }
    );
  }
}
