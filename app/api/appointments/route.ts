import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { sendAppointmentConfirmation } from "@/lib/email"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { 
      serviceId, 
      appointmentDate, 
      appointmentTime, 
      patientName, 
      patientEmail, 
      patientPhone, 
      notes 
    } = body

    // Validate required fields
    if (!serviceId || !appointmentDate || !appointmentTime || !patientName || !patientEmail || !patientPhone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // First, get service details for email
    const { data: service, error: serviceError } = await supabase
      .from('services')
      .select('*')
      .eq('id', serviceId)
      .single()

    if (serviceError) {
      console.error("Service fetch error:", serviceError)
      return NextResponse.json(
        { error: "Invalid service selected" },
        { status: 400 }
      )
    }

    // Check if time slot is still available
    const { data: existingAppointment, error: checkError } = await supabase
      .from('appointments')
      .select('*')
      .eq('appointment_date', appointmentDate)
      .eq('appointment_time', appointmentTime)
      .eq('status', 'confirmed')

    if (checkError) {
      console.error("Availability check error:", checkError)
    }

    if (existingAppointment && existingAppointment.length > 0) {
      return NextResponse.json(
        { error: "This time slot is no longer available. Please choose another time." },
        { status: 409 }
      )
    }

    // Create the appointment
    const { data: appointment, error: insertError } = await supabase
      .from('appointments')
      .insert({
        patient_name: patientName,
        patient_email: patientEmail,
        patient_phone: patientPhone,
        service_id: serviceId,
        appointment_date: appointmentDate,
        appointment_time: appointmentTime,
        notes: notes,
        status: 'confirmed'
      })
      .select()
      .single()

    if (insertError) {
      console.error("Appointment creation error:", insertError)
      return NextResponse.json(
        { error: "Failed to create appointment: " + insertError.message },
        { status: 500 }
      )
    }

    // Send confirmation emails
    const emailDetails = {
      patientName,
      patientEmail,
      patientPhone,
      patientMessage: notes,
      serviceName: service.name,
      appointmentDate,
      appointmentTime
    }

    const emailSent = await sendAppointmentConfirmation(emailDetails)

    if (!emailSent) {
      console.warn("Email sending failed, but appointment was created")
    }

    return NextResponse.json({ 
      success: true, 
      appointment,
      emailSent 
    })

  } catch (error) {
    console.error("Unexpected error in appointments API:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export const dynamic = "force-dynamic"