import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid request data.",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    // Placeholder for future integration (email provider/CRM)
    // Example: await sendContactEmail(parsed.data)

    return NextResponse.json(
      {
        ok: true,
        message: "Message received. We'll get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}
