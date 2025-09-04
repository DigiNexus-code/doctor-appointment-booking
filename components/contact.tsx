import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to take the next step in your healthcare journey? Contact us today to schedule your appointment or ask
            any questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="backdrop-blur-lg bg-white/20 border border-white/30 hover:bg-white/30 transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
              <p className="text-gray-600 text-sm mb-2">Call us directly</p>
              <a href="tel:+923044895859" className="text-emerald-600 font-semibold hover:text-emerald-700">
                0304-4895859
              </a>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-lg bg-white/20 border border-white/30 hover:bg-white/30 transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600 text-sm mb-2">Send us a message</p>
              <a
                href="mailto:drmuhammadtayyab47@gmail.com"
                className="text-emerald-600 font-semibold hover:text-emerald-700"
              >
                drmuhammadtayyab47@gmail.com
              </a>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-lg bg-white/20 border border-white/30 hover:bg-white/30 transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-600 text-sm mb-2">Visit our clinic</p>
              <p className="text-emerald-600 font-semibold text-sm">
                Shop # 18 Main Boulevard
                <br />
                Block D, New Lahore City Society
                <br />
                Lahore, Pakistan
              </p>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-lg bg-white/20 border border-white/30 hover:bg-white/30 transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Hours</h3>
              <p className="text-gray-600 text-sm mb-2">We're open</p>
              <div className="text-emerald-600 font-semibold text-sm">
                <p>Mon-Sat: 6PM-10PM</p>
                <p>Sunday: Closed</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
