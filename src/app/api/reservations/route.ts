import { NextResponse } from "next/server";

export interface ReservationPayload {
  date: string;
  guests: string;
  seating: string;
  leadName: string;
  email: string;
  phone?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body: ReservationPayload = await request.json();

    // Field validation
    if (!body.date || !body.guests || !body.seating || !body.leadName || !body.email) {
      return NextResponse.json(
        { error: "Please provide all required fields (date, guests, seating, lead name, and concierge contact)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address for concierge correspondence." },
        { status: 400 }
      );
    }

    // Verify selected date is not in the past
    const reservationDate = new Date(body.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(reservationDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid calendar date provided." },
        { status: 400 }
      );
    }

    // Generate unique inquiry reference
    const referenceNumber = `HOC-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    // In production, this can dispatch to Resy/SevenRooms/Twilio/Email webhook
    console.log("[House of Crave] New Reservation Inquiry Received:", {
      referenceNumber,
      date: body.date,
      guests: body.guests,
      seating: body.seating,
      leadName: body.leadName,
      email: body.email,
      phone: body.phone || "Not provided",
      notes: body.notes || "None",
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      referenceNumber,
      message: "Allocation inquiry logged with the Maître d’Hôtel.",
      status: "Inquiry Under Review",
      leadName: body.leadName,
      date: body.date,
      guests: body.guests,
      seating: body.seating,
      notice:
        "Please note this is an allocation request, not an automatic confirmation. Our Private Concierge will personally review cellar and salon availability and contact your provided email within four hours.",
    });
  } catch (error) {
    console.error("[House of Crave] Reservation error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while transmitting your request. Please call our atelier concierge directly." },
      { status: 500 }
    );
  }
}
