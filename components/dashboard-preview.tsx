"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Activity, DollarSign } from "lucide-react"

export function Dashboard() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Powerful{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Analytics Dashboard
              </span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Get real-time insights into your gym's performance with comprehensive analytics. Track member
              demographics, attendance patterns, subscription status, and revenue metrics.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <Card className="border-border/50">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">2,543</div>
                      <div className="text-xs text-muted-foreground">Active Members</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Activity className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">89%</div>
                      <div className="text-xs text-muted-foreground">Attendance Rate</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-chart-4" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">+23%</div>
                      <div className="text-xs text-muted-foreground">Growth Rate</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-chart-5/10 flex items-center justify-center">
                      <DollarSign className="h-5 w-5 text-chart-5" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">$45K</div>
                      <div className="text-xs text-muted-foreground">Monthly Revenue</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-01%20at%2017.26.58-zf3i38vnyp7QwTJKro12xTH1Xgxi0H.png"
              alt="Analytics Dashboard"
              className="relative rounded-2xl shadow-2xl border border-border/50"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
