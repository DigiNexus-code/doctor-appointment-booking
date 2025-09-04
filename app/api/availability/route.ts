import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date')
    
    if (!date) {
      return NextResponse.json(
        { error: "Date parameter is required" },
        { status: 400 }
      )
    }

    // Validate date format
    if (!isValidDate(date)) {
      return NextResponse.json(
        { error: "Invalid date format. Use YYYY-MM-DD" },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    console.log("🔍 Fetching availability for date:", date)
    
    // Convert date to day of week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    const appointmentDate = new Date(date)
    const dayOfWeek = appointmentDate.getDay() // 0-6

    console.log("📅 Day of week:", dayOfWeek, getDayName(dayOfWeek))

    // Get all availability rules for this day of week
    const { data: availabilityRules, error: availabilityError } = await supabase
      .from('availability')
      .select('*')
      .eq('day_of_week', dayOfWeek)
      .eq('is_available', true)
      .order('start_time')

    if (availabilityError) {
      console.error("❌ Availability error:", availabilityError)
      return NextResponse.json(
        { 
          error: "Error fetching availability rules",
          availableSlots: []
        },
        { status: 500 }
      )
    }

    console.log("📋 Availability rules found:", availabilityRules?.length)

    if (!availabilityRules || availabilityRules.length === 0) {
      console.log("⚠️ No availability configured for day:", dayOfWeek, getDayName(dayOfWeek))
      return NextResponse.json(
        { 
          error: "No availability configured for this day",
          availableSlots: []
        },
        { status: 404 }
      )
    }

    // Log the availability rules for debugging
    availabilityRules.forEach(rule => {
      console.log(`⏰ Availability: ${rule.start_time} to ${rule.end_time}`)
    })

    // Get already booked appointments for this date - FIXED TIME FORMAT
    const { data: existingAppointments, error: appointmentsError } = await supabase
      .from('appointments')
      .select('appointment_time')
      .eq('appointment_date', date)
      .eq('status', 'confirmed')

    if (appointmentsError) {
      console.error("❌ Appointments error:", appointmentsError)
      // Continue with empty booked times
    }

    // NORMALIZE TIME FORMAT: Convert "18:00:00" to "18:00"
    const bookedTimes = existingAppointments?.map(apt => {
      const timeParts = apt.appointment_time.split(':')
      return `${timeParts[0]}:${timeParts[1]}` // Return HH:MM format
    }) || []

    console.log("📌 Booked times (normalized):", bookedTimes)

    // Generate available time slots for each availability rule
    let allAvailableSlots: { value: string; label: string; isBooked: boolean }[] = []
    
    for (const rule of availabilityRules) {
      const slots = generateTimeSlots(
        rule.start_time,
        rule.end_time,
        bookedTimes
      )
      allAvailableSlots = [...allAvailableSlots, ...slots]
    }

    console.log("✅ Generated", allAvailableSlots.length, "time slots")
    console.log("📊 Available slots:", allAvailableSlots)

    return NextResponse.json({ 
      availableSlots: allAvailableSlots,
      bookedSlots: bookedTimes 
    })

  } catch (error) {
    console.error("💥 Unexpected error in availability API:", error)
    return NextResponse.json(
      { 
        error: "Internal server error",
        availableSlots: []
      },
      { status: 500 }
    )
  }
}

// Helper function to generate time slots - FIXED
function generateTimeSlots(startTime: string, endTime: string, bookedTimes: string[]): 
{ value: string; label: string; isBooked: boolean }[] {
  const slots: { value: string; label: string; isBooked: boolean }[] = []
  
  // Parse the time strings directly (they're already in HH:MM:SS format)
  const startTimeParts = startTime.split(':')
  const endTimeParts = endTime.split(':')
  
  const startHours = parseInt(startTimeParts[0])
  const startMinutes = parseInt(startTimeParts[1])
  const endHours = parseInt(endTimeParts[0])
  const endMinutes = parseInt(endTimeParts[1])
  
  let currentHour = startHours
  let currentMinute = startMinutes
  
  console.log(`⏱️ Generating slots from ${startHours}:${startMinutes} to ${endHours}:${endMinutes}`)
  
  while (currentHour < endHours || (currentHour === endHours && currentMinute < endMinutes)) {
    const timeString = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`
    const isBooked = bookedTimes.includes(timeString)
    
    slots.push({
      value: timeString,
      label: formatTimeDisplay(timeString),
      isBooked: isBooked
    })
    
    // Add 30 minutes
    currentMinute += 30
    if (currentMinute >= 60) {
      currentHour += 1
      currentMinute -= 60
    }
    
    // Safety break to prevent infinite loops
    if (slots.length > 48) {
      console.error("⚠️ Safety break: Too many slots generated")
      break
    }
  }
  
  console.log(`✅ Generated ${slots.length} time slots`)
  return slots
}

// Helper function to format time for display (e.g., "14:30" → "2:30 PM")
function formatTimeDisplay(timeString: string): string {
  const [hours, minutes] = timeString.split(':').map(Number)
  const period = hours >= 12 ? 'PM' : 'AM'
  const displayHours = hours % 12 || 12
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`
}

// Helper function to validate date format
function isValidDate(dateString: string): boolean {
  const regex = /^\d{4}-\d{2}-\d{2}$/
  if (!regex.test(dateString)) return false
  
  const date = new Date(dateString)
  return date instanceof Date && !isNaN(date.getTime())
}

// Helper function to get day name for logging
function getDayName(dayOfWeek: number): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[dayOfWeek] || 'Unknown'
}

export const dynamic = "force-dynamic"