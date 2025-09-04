"use client"

import { useState, useEffect } from "react"
import { Star, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const reviews = [
  {
    id: 1,
    name: "Ahmad Hassan",
    rating: 5,
    text: "Excellent doctor! Very caring and professional with children. My son was comfortable throughout the visit.",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Fatima Khan",
    rating: 5,
    text: "Dr. Tayyab is amazing with kids. The clinic is clean and well-maintained. Highly recommended for family care.",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Sarah Ahmed",
    rating: 5,
    text: "Best pediatrician in the area! Very patient with children and explains everything clearly to parents.",
    date: "3 weeks ago",
  },
  {
    id: 4,
    name: "Muhammad Ali",
    rating: 5,
    text: "Great experience! The doctor took time to explain everything clearly. Very satisfied with the treatment.",
    date: "1 week ago",
  },
  {
    id: 5,
    name: "Ayesha Malik",
    rating: 5,
    text: "Professional service and caring staff. The clinic timing is very convenient for working parents.",
    date: "2 weeks ago",
  },
  {
    id: 6,
    name: "Usman Ahmed",
    rating: 4,
    text: "Good doctor with modern facilities. My daughter felt comfortable during the checkup.",
    date: "1 month ago",
  },
  {
    id: 7,
    name: "Zainab Sheikh",
    rating: 5,
    text: "Highly recommend Dr. Tayyab for children's healthcare. Very gentle and knowledgeable doctor.",
    date: "3 days ago",
  },
  {
    id: 8,
    name: "Hassan Raza",
    rating: 5,
    text: "Excellent service and care. The clinic is well-equipped and the staff is very friendly.",
    date: "1 week ago",
  },
  {
    id: 9,
    name: "Mariam Khan",
    rating: 5,
    text: "Dr. Tayyab has been treating my family for years. Always professional and caring.",
    date: "2 months ago",
  },
  {
    id: 10,
    name: "Ali Haider",
    rating: 5,
    text: "Great doctor! My kids love visiting him. Clean clinic with modern equipment.",
    date: "1 month ago",
  },
]

export function Reviews() {
  const [currentReview, setCurrentReview] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [])

  const openGoogleMaps = () => {
    window.open("https://maps.app.goo.gl/26TwCxRQD3bRF5Jw8", "_blank")
  }

  return (
    <section className="py-24 bg-gradient-to-br from-emerald-50/50 via-white to-teal-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            What Our{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Patients Say
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Read authentic reviews from families who trust us with their healthcare needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Google Rating Card */}
          <div className="glass glass-hover rounded-3xl p-12 shadow-2xl border border-white/30">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <div className="text-6xl font-bold text-emerald-600">4.9</div>
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-2xl font-semibold text-foreground">Excellent Rating</p>
                <p className="text-lg text-muted-foreground">Based on 70 Google Reviews</p>
              </div>

              <div className="space-y-4">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-24%20at%2012.55.31%20PM-6ybVvMYqeyVx1b7DsJbddVXMS9EAWy.png"
                  alt="Google Reviews Rating"
                  className="w-full max-w-sm mx-auto rounded-2xl shadow-lg"
                />
              </div>

              <Button
                onClick={openGoogleMaps}
                className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                View All Reviews on Google
              </Button>
            </div>
          </div>

          {/* Animated Reviews */}
          <div className="space-y-8">
            <div className="glass glass-hover rounded-3xl p-8 shadow-2xl border border-white/30 min-h-[300px] flex flex-col justify-center">
              <div className="space-y-6">
                <div className="flex gap-1">
                  {[...Array(reviews[currentReview].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-xl text-foreground leading-relaxed font-medium">
                  "{reviews[currentReview].text}"
                </blockquote>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground text-lg">{reviews[currentReview].name}</p>
                    <p className="text-muted-foreground">{reviews[currentReview].date}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={openGoogleMaps}
                    className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Review Navigation Dots */}
            <div className="flex justify-center gap-3">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentReview ? "bg-emerald-600 scale-125" : "bg-emerald-200 hover:bg-emerald-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
