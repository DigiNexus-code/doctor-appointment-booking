"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Baby, Users, Stethoscope, Heart, Thermometer, Pill, Clock, DollarSign, Loader2 } from "lucide-react"
import { useEffect, useState } from "react"

interface Service {
  id: string
  name: string
  description: string
  duration: number
  price: number
  created_at: string
  updated_at: string
}

// Static service metadata (for icons, colors, etc.)
const serviceMetadata = [
  {
    id: "69c4f76e-9c23-4884-bbb1-55ff1b699324", // Pediatric Care
    icon: Baby,
    color: "from-emerald-500/20 to-emerald-500/10",
    iconColor: "text-emerald-500",
  },
  {
    id: "556e866d-4091-45e0-960d-6ee9d4c55ab0", // Family Medicine
    icon: Users,
    color: "from-teal-500/20 to-teal-500/10",
    iconColor: "text-teal-500",
  },
  {
    id: "9fbf4098-bb1f-4985-b23f-96b2b9da7399", // General Consultation
    icon: Stethoscope,
    color: "from-blue-500/20 to-blue-500/10",
    iconColor: "text-blue-500",
  },
  {
    id: "4feb52c9-142f-4660-af72-5e7984840a46", // Fever & Infection Treatment
    icon: Thermometer,
    color: "from-red-500/20 to-red-500/10",
    iconColor: "text-red-500",
  },
  {
    id: "62245ddd-53f8-4b80-bf76-5d9b90f17711", // Preventive Care
    icon: Heart,
    color: "from-pink-500/20 to-pink-500/10",
    iconColor: "text-pink-500",
  },
  {
    id: "3520daa2-065a-4c7a-9c8f-10d1d90305ee", // Chronic Disease Management
    icon: Pill,
    color: "from-purple-500/20 to-purple-500/10",
    iconColor: "text-purple-500",
  },
]

export function Services() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch('/api/services?t=' + Date.now(), {
          cache: 'no-store'
        })
        
        if (!response.ok) {
          throw new Error(`Failed to fetch services: ${response.status}`)
        }
        
        const data = await response.json()
        
        // Handle different response structures
        if (Array.isArray(data)) {
          setServices(data)
        } else if (data && Array.isArray(data.services)) {
          setServices(data.services)
        } else if (data && Array.isArray(data.data)) {
          setServices(data.data)
        } else {
          throw new Error('Invalid response format from API')
        }
        
      } catch (err) {
        console.error('Error fetching services:', err)
        setError(err instanceof Error ? err.message : 'Failed to load services')
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })
  }

  if (loading) {
    return (
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Baby className="w-4 h-4" />
              Children & Family Care
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Our Medical Services</h2>
            <div className="flex justify-center items-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-red-500/10 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              ⚠️ Error
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Our Medical Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              {error}
            </p>
            <Button 
              onClick={() => window.location.reload()}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Try Again
            </Button>
          </div>
        </div>
      </section>
    )
  }

  if (!services || services.length === 0) {
    return (
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              ℹ️ No Services
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Our Medical Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              No services available at the moment. Please check back later.
            </p>
          </div>
        </div>
      </section>
    )
  }

  // Merge API data with static metadata
  const mergedServices = services.map(service => {
    const metadata = serviceMetadata.find(m => m.id === service.id)
    return {
      ...service,
      icon: metadata?.icon || Stethoscope,
      color: metadata?.color || "from-gray-500/20 to-gray-500/10",
      iconColor: metadata?.iconColor || "text-gray-500",
    }
  })

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Baby className="w-4 h-4" />
            Children & Family Care
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Our Medical Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Specialized healthcare services for children and families at Tayyab Children & Family Care Clinic. Expert
            medical care with compassionate treatment in a comfortable environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mergedServices.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="backdrop-blur-xl bg-card/80 border border-border/50 hover:bg-card/90 transition-all duration-500 group hover:shadow-2xl hover:scale-105"
              >
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div
                      className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <Icon className={`w-10 h-10 ${service.iconColor}`} />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-card-foreground mb-3">{service.name}</h3>
                      <p className="text-muted-foreground leading-relaxed text-base">{service.description}</p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm font-medium">{service.duration} min</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-accent" />
                          <span className="text-xl font-bold text-accent">Rs. {service.price}</span>
                        </div>
                      </div>

                      <Button
                        onClick={scrollToBooking}
                        className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300"
                        variant="outline"
                      >
                        Book Appointment
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}