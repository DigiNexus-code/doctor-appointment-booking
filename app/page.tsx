import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { BookingSection } from "@/components/booking-section"
import { Reviews } from "@/components/reviews"
import { Gallery } from "@/components/gallery"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <Navigation />
      <Hero />
      <Services />
      <Gallery />
      <Reviews />
      <BookingSection />
      <About />
      <Contact />
    </main>
  )
}
