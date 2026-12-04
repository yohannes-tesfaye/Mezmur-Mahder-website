import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createMessageSchema, getValidationMessages } from "@/lib/validations";

export async function POST(request: Request) {
  const locale = request.headers.get("x-locale") ?? "en";
  try {
    const json = await request.json();
    const parsed = createMessageSchema(getValidationMessages(locale)).safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const { name, phone, email, subject, body, branchId } = parsed.data;
    const msg = await prisma.message.create({
      data: {
        name,
        phone,
        email: email || null,
        subject: subject || null,
        body,
        branchId: branchId || null,
      },
    });
    return NextResponse.json({ ok: true, id: msg.id });
  } catch (error) {
    console.error("message error", error);
    return NextResponse.json(
      { ok: false, code: "SERVER", message: getValidationMessages(locale).serverError },
      { status: 500 }
    );
  }
}
