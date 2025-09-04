// http://localhost:3000/api/test
// http://localhost:3000/api/services
import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()
    
    // Test connection by listing tables
    const { data, error } = await supabase
      .from('services')
      .select('count')
      .limit(1)

    if (error) {
      console.error("Supabase connection error:", error)
      return NextResponse.json({ 
        status: "error", 
        message: error.message,
        hint: error.hint,
        details: error.details
      }, { status: 500 })
    }

    return NextResponse.json({ 
      status: "success", 
      message: "Connected to Supabase successfully",
      tables: ["services", "appointments", "availability"]
    })
  } catch (error) {
    console.error("Server error:", error)
    return NextResponse.json({ 
      status: "error", 
      message: "Internal server error" 
    }, { status: 500 })
  }
}