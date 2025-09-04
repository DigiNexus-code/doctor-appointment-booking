"use client"

import { Button } from "@/components/ui/button"
import { Calendar, Shield, Clock, Award, Heart, Phone, MapPin } from "lucide-react"

export function Hero() {
  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-white/60 to-teal-50/80"></div>
      <div className="absolute inset-0 bg-[url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-24%20at%2012.54.19%20PM-Ld7JHD7wCbbTpMyJRFmYMbpfp2hoK0.png')] bg-cover bg-center opacity-10"></div>

      <div className="absolute top-20 left-10 w-24 h-24 glass rounded-full animate-pulse bg-emerald-100/20"></div>
      <div className="absolute bottom-32 right-16 w-40 h-40 glass rounded-full animate-pulse delay-1000 bg-teal-100/20"></div>
      <div className="absolute top-1/3 right-1/4 w-20 h-20 glass rounded-full animate-pulse delay-500 bg-green-100/20"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 glass rounded-full animate-pulse delay-700 bg-emerald-200/20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 glass glass-hover px-6 py-3 rounded-full text-sm font-semibold text-emerald-700 border border-emerald-500/20">
                <Heart className="w-4 h-4" />
                Children & Family Care Specialist
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-foreground">Tayyab Children &</span>
                <br />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 bg-clip-text text-transparent">
                  Family Care Clinic
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
                Providing exceptional pediatric and family healthcare in Lahore. Specialized medical care for children
                and families with modern facilities and compassionate treatment in a comfortable environment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToBooking}
                className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white text-lg px-12 py-6 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 backdrop-blur-sm border border-white/20"
              >
                <Calendar className="w-5 h-5 mr-3" />
                Book Appointment
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass glass-hover border-2 border-emerald-500/30 text-lg px-12 py-6 rounded-2xl text-emerald-700 font-semibold bg-transparent"
                onClick={() => window.open("tel:03044895859", "_self")}
              >
                <Phone className="w-5 h-5 mr-3" />
                Call Now
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12">
              <div className="text-center group">
                <div className="glass glass-hover w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
                  <Award className="w-10 h-10 text-emerald-600" />
                </div>
                <p className="text-sm font-bold text-foreground">4.9 Rating</p>
                <p className="text-xs text-muted-foreground mt-1">70 Reviews</p>
              </div>
              <div className="text-center group">
                <div className="glass glass-hover w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-teal-500/20">
                  <Clock className="w-10 h-10 text-teal-600" />
                </div>
                <p className="text-sm font-bold text-foreground">6PM - 10PM</p>
                <p className="text-xs text-muted-foreground mt-1">Mon - Sat</p>
              </div>
              <div className="text-center group">
                <div className="glass glass-hover w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                  <Shield className="w-10 h-10 text-green-600" />
                </div>
                <p className="text-sm font-bold text-foreground">Specialized</p>
                <p className="text-xs text-muted-foreground mt-1">Pediatric Care</p>
              </div>
              <div className="text-center group">
                <div className="glass glass-hover w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
                  <MapPin className="w-10 h-10 text-emerald-600" />
                </div>
                <p className="text-sm font-bold text-foreground">Lahore</p>
                <p className="text-xs text-muted-foreground mt-1">New Lahore City</p>
              </div>
            </div>
          </div>

          {/* Right Content - Quick Booking Card */}
          <div className="relative">
            <div className="glass glass-hover rounded-3xl p-12 shadow-2xl border border-white/30">
              <div className="space-y-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 via-teal-500 to-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Calendar className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-card-foreground mb-4">Quick Booking</h3>
                  <p className="text-muted-foreground text-lg">Schedule your consultation today</p>
                </div>

                <div className="space-y-4">
                  <div className="glass glass-hover rounded-2xl p-6 border border-white/20">
                    <div className="flex items-center justify-between">
                      <span className="text-card-foreground font-semibold text-lg">Clinic Hours</span>
                      <span className="text-emerald-600 font-bold text-lg">6PM - 10PM</span>
                    </div>
                  </div>

                  <div className="glass glass-hover rounded-2xl p-6 border border-white/20">
                    <div className="flex items-center justify-between">
                      <span className="text-card-foreground font-semibold text-lg">Contact</span>
                      <span className="text-teal-600 font-bold text-lg">0304-4895859</span>
                    </div>
                  </div>

                  <div className="glass glass-hover rounded-2xl p-6 border border-white/20">
                    <div className="flex items-center justify-between">
                      <span className="text-card-foreground font-semibold text-lg">Location</span>
                      <span className="text-card-foreground font-bold text-sm">Block D, New Lahore</span>
                    </div>
                  </div>
                </div>

                <Button
                  size="lg"
                  onClick={scrollToBooking}
                  className="w-full bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 hover:from-emerald-700 hover:via-teal-600 hover:to-green-600 text-lg py-6 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 border border-white/20"
                >
                  <Calendar className="w-5 h-5 mr-3" />
                  Book Your Appointment
                </Button>
              </div>
            </div>

            <div className="absolute -top-8 -right-8 w-40 h-40 glass rounded-full animate-pulse opacity-60 bg-emerald-100/10"></div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 glass rounded-full animate-pulse delay-1000 opacity-40 bg-teal-100/10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
