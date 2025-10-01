"use client"

import { Card, CardContent } from "@/components/ui/card"
import { QrCode, Users, BarChart3, Shield, Smartphone, Zap } from "lucide-react"

const features = [
  {
    icon: QrCode,
    title: "QR Code Check-In",
    description: "Lightning-fast member check-ins with secure QR codes. Reception staff can verify members instantly.",
  },
  {
    icon: Users,
    title: "Member Management",
    description: "Complete client profiles with subscription tracking, attendance history, and personalized QR codes.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Real-time insights into member demographics, attendance patterns, and revenue metrics.",
  },
  {
    icon: Shield,
    title: "Secure Access Control",
    description: "Role-based permissions for staff, reception, and administrators with full audit trails.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Members access their QR codes from any device. Staff manage operations on the go.",
  },
  {
    icon: Zap,
    title: "Instant Notifications",
    description: "Automated email notifications for registrations, renewals, and important updates.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Manage Your Gym
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Powerful features designed for modern fitness centers, from boutique studios to large gym chains.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
