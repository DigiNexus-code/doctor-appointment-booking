"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, User, Mail, Phone, MessageSquare, Database } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface Service {
  id: string
  name: string
  duration: number
  price: number
}

interface TimeSlot {
  value: string
  label: string
  isBooked: boolean
}

interface BookingForm {
  serviceId: string
  appointmentDate: string
  appointmentTime: string
  patientName: string
  patientEmail: string
  patientPhone: string
  notes: string
}

export function BookingSection() {
  const [services, setServices] = useState<Service[]>([])
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [databaseSetup, setDatabaseSetup] = useState<boolean | null>(null)
  const [form, setForm] = useState<BookingForm>({
    serviceId: "",
    appointmentDate: "",
    appointmentTime: "",
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    notes: "",
  })

  useEffect(() => {
    loadServices()
  }, [])

  useEffect(() => {
    if (form.appointmentDate) {
      loadAvailableSlots(form.appointmentDate)
    } else {
      setAvailableSlots([])
    }
  }, [form.appointmentDate])

  const loadServices = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("services").select("*").order("name")

      if (error) {
        if (error.message.includes("does not exist") || error.message.includes("schema cache")) {
          setDatabaseSetup(false)
          return
        }
        throw error
      }
      setDatabaseSetup(true)
      setServices(data || [])
    } catch (err) {
      console.error("Error loading services:", err)
      setDatabaseSetup(false)
    }
  }

  const loadAvailableSlots = async (date: string) => {
    setLoadingSlots(true)
    try {
      console.log("📞 Fetching availability for:", date)
      const response = await fetch(`/api/availability?date=${date}`)
      
      if (!response.ok) {
        if (response.status === 404) {
          console.log("Availability not configured, using default times")
          const defaultSlots = generateDefaultTimeSlots()
          setAvailableSlots(defaultSlots)
          return
        }
        throw new Error(`Failed to load available slots: ${response.status}`)
      }
      
      const result = await response.json()
      console.log("📦 API Response:", result)
      setAvailableSlots(result.availableSlots || [])
      
      if (form.appointmentTime && result.availableSlots) {
        const selectedSlot = result.availableSlots.find((slot: TimeSlot) => slot.value === form.appointmentTime)
        if (selectedSlot && selectedSlot.isBooked) {
          setForm(prev => ({ ...prev, appointmentTime: "" }))
        }
      }
    } catch (err) {
      console.error("Error loading available slots:", err)
      const defaultSlots = generateDefaultTimeSlots()
      setAvailableSlots(defaultSlots)
    } finally {
      setLoadingSlots(false)
    }
  }

  const generateDefaultTimeSlots = (): TimeSlot[] => {
    const slots: TimeSlot[] = []
    for (let hour = 18; hour < 22; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
        slots.push({
          value: timeString,
          label: formatTimeDisplay(timeString),
          isBooked: false
        })
      }
    }
    return slots
  }

  const formatTimeDisplay = (timeString: string): string => {
    const [hours, minutes] = timeString.split(':').map(Number)
    const period = hours >= 12 ? 'PM' : 'AM'
    const displayHours = hours % 12 || 12
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to book appointment")
      }

      setSuccess(true)
      setForm({
        serviceId: "",
        appointmentDate: "",
        appointmentTime: "",
        patientName: "",
        patientEmail: "",
        patientPhone: "",
        notes: "",
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const updateForm = (field: keyof BookingForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleRefresh = async () => {
    setDatabaseSetup(null)
    setError(null)
    await loadServices()
  }

  const today = new Date().toISOString().split("T")[0]

  if (databaseSetup === false) {
    return (
      <section id="booking" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-50/50 to-orange-50/50">
        <div className="max-w-4xl mx-auto">
          <Card className="backdrop-blur-lg bg-white/20 border border-white/30">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Database className="w-10 h-10 text-amber-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Database Setup Required</h2>
              <p className="text-xl text-gray-600 mb-8">
                The appointment booking system requires database tables to be created. Please run the following SQL
                scripts to set up the database:
              </p>
              <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-semibold text-gray-900 mb-4">Required Scripts (run in order):</h3>
                <ol className="space-y-2 text-sm text-gray-700">
                  <li>
                    1. <code className="bg-gray-200 px-2 py-1 rounded">scripts/001_create_services.sql</code>
                  </li>
                  <li>
                    2. <code className="bg-gray-200 px-2 py-1 rounded">scripts/002_create_appointments.sql</code>
                  </li>
                  <li>
                    3. <code className="bg-gray-200 px-2 py-1 rounded">scripts/003_create_availability.sql</code>
                  </li>
                </ol>
              </div>
              <Button
                onClick={handleRefresh}
                disabled={databaseSetup === null}
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
              >
                {databaseSetup === null ? "Checking..." : "Refresh After Setup"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  if (success) {
    return (
      <section id="booking" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50/50 to-blue-50/50">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="backdrop-blur-lg bg-white/20 border border-white/30">
            <CardContent className="p-12">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Appointment Booked Successfully!</h2>
              <p className="text-xl text-gray-600 mb-8">
                Thank you for booking your appointment. You will receive a confirmation email shortly with all the
                details.
              </p>
              <Button
                onClick={() => setSuccess(false)}
                className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
              >
                Book Another Appointment
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50/50 to-teal-50/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Book Your Appointment</h2>
          <p className="text-xl text-gray-600">
            Schedule your consultation with Dr. Muhammad Tayyab. Choose your preferred service, date, and time.
          </p>
        </div>

        <Card className="backdrop-blur-lg bg-white/20 border border-white/30">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-gray-900">Appointment Details</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {databaseSetup === null ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading booking system...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <Label htmlFor="service" className="text-base font-medium text-gray-900">
                    Select Service *
                  </Label>
                  <Select value={form.serviceId} onValueChange={(value) => updateForm("serviceId", value)}>
                    <SelectTrigger className="backdrop-blur-sm bg-white/40 border border-white/30">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.id} value={service.id}>
                          {service.name} - ${service.price} ({service.duration} min)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-base font-medium text-gray-900">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Preferred Date *
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      min={today}
                      value={form.appointmentDate}
                      onChange={(e) => updateForm("appointmentDate", e.target.value)}
                      className="backdrop-blur-sm bg-white/40 border border-white/30"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-base font-medium text-gray-900">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Available Times *
                    </Label>
                    <Select
                      value={form.appointmentTime}
                      onValueChange={(value) => updateForm("appointmentTime", value)}
                      disabled={!form.appointmentDate || loadingSlots}
                    >
                      <SelectTrigger className="backdrop-blur-sm bg-white/40 border border-white/30">
                        <SelectValue
                          placeholder={
                            !form.appointmentDate
                              ? "Select date first"
                              : loadingSlots
                                ? "Loading times..."
                                : availableSlots.length === 0
                                  ? "No times available"
                                  : form.appointmentTime || "Choose time"
                          }
                        />
                        {form.appointmentDate && !loadingSlots && availableSlots.length > 0 && (
                          <span className="text-xs text-muted-foreground ml-2">
                            {availableSlots.filter(slot => !slot.isBooked).length} available
                          </span>
                        )}
                      </SelectTrigger>
                      <SelectContent>
                        {availableSlots.map((slot) => (
                          <SelectItem 
                            key={slot.value} 
                            value={slot.value}
                            disabled={slot.isBooked}
                            className={slot.isBooked 
                              ? "text-red-500 line-through opacity-70 cursor-not-allowed bg-red-50" 
                              : "text-foreground cursor-pointer hover:bg-accent"
                            }
                          >
                            <div className="flex items-center justify-between w-full">
                              <span>{slot.label}</span>
                              {slot.isBooked && (
                                <span className="text-red-500 text-xs font-medium ml-2">(Booked)</span>
                              )}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Status Indicator - CORRECTLY PLACED */}
                    {form.appointmentDate && !loadingSlots && availableSlots.length > 0 && (
                      <div className="text-sm text-muted-foreground mt-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                          <span>{availableSlots.filter(slot => !slot.isBooked).length} time slots available</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                          <span>{availableSlots.filter(slot => slot.isBooked).length} time slots booked</span>
                        </div>
                      </div>
                    )}

                    {/* Single Error Message - REMOVED DUPLICATE */}
                    {form.appointmentDate && availableSlots.length === 0 && !loadingSlots && (
                      <p className="text-sm text-amber-600 bg-amber-50 p-2 rounded-md mt-2">
                        No available times for {new Date(form.appointmentDate).toLocaleDateString()}. 
                        Please select another date.
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-white/20 pb-2">
                    Patient Information
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-base font-medium text-gray-900">
                      <User className="w-4 h-4 inline mr-2" />
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={form.patientName}
                      onChange={(e) => updateForm("patientName", e.target.value)}
                      className="backdrop-blur-sm bg-white/40 border border-white/30"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base font-medium text-gray-900">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.patientEmail}
                        onChange={(e) => updateForm("patientEmail", e.target.value)}
                        className="backdrop-blur-sm bg-white/40 border border-white/30"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base font-medium text-gray-900">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={form.patientPhone}
                        onChange={(e) => updateForm("patientPhone", e.target.value)}
                        className="backdrop-blur-sm bg-white/40 border border-white/30"
                        placeholder="(123) 456-7890"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-base font-medium text-gray-900">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      Additional Notes (Optional)
                    </Label>
                    <Textarea
                      id="notes"
                      value={form.notes}
                      onChange={(e) => updateForm("notes", e.target.value)}
                      className="backdrop-blur-sm bg-white/40 border border-white/30 min-h-[100px]"
                      placeholder="Any specific concerns or information you'd like to share..."
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading || !form.appointmentDate || availableSlots.length === 0}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-lg py-3"
                >
                  {loading ? "Booking Appointment..." : "Book Appointment"}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}