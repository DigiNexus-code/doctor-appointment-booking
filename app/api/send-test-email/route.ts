import { NextResponse } from "next/server"
import { sendAppointmentConfirmation } from "@/lib/email"

export async function POST() {
  try {
    // Send a test email with sample data
    const emailSent = await sendAppointmentConfirmation({
      patientName: "John Doe",
      patientEmail: "test@example.com",
      serviceName: "General Consultation",
      appointmentDate: "2024-01-15",
      appointmentTime: "14:30",
    })

    return NextResponse.json({
      success: emailSent,
      message: emailSent ? "Test email sent successfully" : "Failed to send test email",
    })
  } catch (error) {
    console.error("Error sending test email:", error)
    return NextResponse.json({ error: "Failed to send test email" }, { status: 500 })
  }
}
