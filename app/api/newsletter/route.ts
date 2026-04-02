import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid email address.",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    // Placeholder for future integration (e.g., ConvertKit/Mailchimp/Resend)
    // Example: await addSubscriber(parsed.data.email)

    return NextResponse.json(
      {
        ok: true,
        message: "You’re subscribed! Weekly Grillz updates are on the way.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/newsletter error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to subscribe right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
