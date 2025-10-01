"use client"

import { Card, CardContent } from "@/components/ui/card"
import { UserPlus, Mail, QrCode, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Add Members",
    description: "Reception staff adds new members through the intuitive dashboard with all necessary details.",
  },
  {
    icon: Mail,
    title: "Automatic Email",
    description: "Members receive a welcome email with their unique QR code and account access information.",
  },
  {
    icon: QrCode,
    title: "QR Code Access",
    description: "Members can access their QR code from their account or email for quick check-ins.",
  },
  {
    icon: CheckCircle,
    title: "Instant Check-In",
    description: "Reception scans the QR code for instant verification and attendance tracking.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            How It <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Simple, efficient workflow from member registration to daily check-ins.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />

          {steps.map((step, index) => (
            <Card key={index} className="relative hover:shadow-lg transition-all duration-300 border-border/50">
              <CardContent className="p-6 space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto">
                    <step.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center">{step.title}</h3>
                <p className="text-muted-foreground text-center leading-relaxed text-sm">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
