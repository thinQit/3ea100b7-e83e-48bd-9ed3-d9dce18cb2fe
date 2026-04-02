import { NextResponse } from "next/server";
import { reservationSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid reservation data.",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    // Placeholder for future integration (booking system/email/SMS)
    // Example: await createReservationTicket(parsed.data)

    return NextResponse.json(
      {
        ok: true,
        message: "Thanks—your reservation request is in. We’ll confirm shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/reservations error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process reservation right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
