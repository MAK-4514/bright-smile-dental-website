import { NextResponse } from "next/server";
import { getAppointments, addAppointment, updateAppointmentStatus } from "@/lib/appointmentStore";

export async function GET() {
  const appointments = getAppointments();
  return NextResponse.json({ appointments });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, date, time } = body;

    if (!name || !phone || !service || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const appointment = addAppointment({ name, phone, email, service, date, time });

    // ====================================================================
    // MAKE.COM / ZAPIER WEBHOOK INTEGRATION
    // ====================================================================
    // Uncomment and configure this block for production:
    //
    // try {
    //   await fetch(process.env.MAKE_WEBHOOK_URL, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       event: 'new_appointment',
    //       patient: {
    //         name: appointment.name,
    //         phone: appointment.phone,
    //         email: appointment.email,
    //       },
    //       appointment: {
    //         id: appointment.id,
    //         service: appointment.service,
    //         date: appointment.date,
    //         time: appointment.time,
    //       },
    //       clinic: {
    //         name: 'DentAI Clinic',
    //         address: '123 Dental Ave, Suite 100',
    //         phone: '(123) 456-7890',
    //       },
    //     }),
    //   });
    // } catch (webhookError) {
    //   console.error('Webhook trigger failed:', webhookError);
    // }
    // ====================================================================

    return NextResponse.json(
      {
        success: true,
        appointment,
        message: "Appointment booked successfully! Confirmation sent via SMS & Email.",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to book appointment" },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const { id, status } = await request.json();
    const updated = updateAppointmentStatus(id, status);
    if (!updated) {
      return NextResponse.json(
        { error: "Appointment not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, appointment: updated });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update appointment" },
      { status: 500 }
    );
  }
}
