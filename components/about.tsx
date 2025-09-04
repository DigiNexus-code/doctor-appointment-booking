import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Award, Users, MapPin, Star, Phone, Mail } from "lucide-react"

export function About() {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-muted/20 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-10">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4" />
                Meet Your Doctor
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8">Dr. Muhammad Tayyab</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                <p>
                  Dr. Muhammad Tayyab is a dedicated pediatrician and family medicine specialist at Tayyab Children &
                  Family Care Clinic. With extensive experience in children's healthcare, he provides compassionate and
                  comprehensive medical care for families in New Lahore City Society.
                </p>
                <p>
                  Dr. Tayyab specializes in pediatric care, family medicine, and preventive healthcare. His approach
                  focuses on building trust with young patients and their families while providing evidence-based
                  medical treatment in a comfortable and caring environment.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="text-center p-6 bg-card/50 rounded-2xl border border-border/30">
                <div className="text-4xl font-bold text-emerald-600 mb-2">8+</div>
                <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-card/50 rounded-2xl border border-border/30">
                <div className="text-4xl font-bold text-teal-600 mb-2">3000+</div>
                <div className="text-sm text-muted-foreground font-medium">Patients Treated</div>
              </div>
              <div className="text-center p-6 bg-card/50 rounded-2xl border border-border/30">
                <div className="text-4xl font-bold text-emerald-600 mb-2">4.9</div>
                <div className="text-sm text-muted-foreground font-medium">Google Rating</div>
              </div>
              <div className="text-center p-6 bg-card/50 rounded-2xl border border-border/30">
                <div className="text-4xl font-bold text-teal-600 mb-2">70</div>
                <div className="text-sm text-muted-foreground font-medium">Patient Reviews</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Call 0304-4895859
              </Button>
              <Button variant="outline" className="border-emerald-600/20 hover:bg-emerald-600/5 bg-transparent">
                <Mail className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="backdrop-blur-xl bg-card/80 border border-border/50 hover:bg-card/90 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 rounded-2xl flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground mb-3">Education</h3>
                    <p className="text-muted-foreground mb-1 font-medium">MBBS - Medical Degree</p>
                    <p className="text-muted-foreground font-medium">Specialized Training in Pediatrics</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl bg-card/80 border border-border/50 hover:bg-card/90 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500/20 to-teal-500/10 rounded-2xl flex items-center justify-center">
                    <Award className="w-8 h-8 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground mb-3">Certifications</h3>
                    <p className="text-muted-foreground mb-1 font-medium">Licensed Medical Practitioner</p>
                    <p className="text-muted-foreground font-medium">Pediatric Care Specialist</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl bg-card/80 border border-border/50 hover:bg-card/90 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-2xl flex items-center justify-center">
                    <Users className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground mb-3">Specializations</h3>
                    <p className="text-muted-foreground mb-1 font-medium">Children & Family Care</p>
                    <p className="text-muted-foreground font-medium">Pediatric Medicine</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl bg-card/80 border border-border/50 hover:bg-card/90 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500/20 to-emerald-500/10 rounded-2xl flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground mb-3">Location</h3>
                    <p className="text-muted-foreground mb-1 font-medium">Tayyab Children & Family Care Clinic</p>
                    <p className="text-muted-foreground font-medium">
                      Shop # 18 Main Boulevard, Block D New Lahore City
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
