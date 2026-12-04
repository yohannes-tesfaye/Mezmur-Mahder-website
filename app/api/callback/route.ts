import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createCallbackSchema, getValidationMessages } from "@/lib/validations";

export async function POST(request: Request) {
  const locale = request.headers.get("x-locale") ?? "en";
  try {
    const json = await request.json();
    const parsed = createCallbackSchema(getValidationMessages(locale)).safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const { name, phone, branchId } = parsed.data;
    const cb = await prisma.callbackRequest.create({
      data: { name, phone, branchId: branchId || null },
    });
    return NextResponse.json({ ok: true, id: cb.id });
  } catch (error) {
    console.error("callback error", error);
    return NextResponse.json(
      { ok: false, code: "SERVER", message: getValidationMessages(locale).serverError },
      { status: 500 }
    );
  }
}
