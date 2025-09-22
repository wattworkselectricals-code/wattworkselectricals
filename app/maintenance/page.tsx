"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Shield, Clock, Zap, Phone, ArrowRight, Star, FileText } from "lucide-react"

export default function MaintenancePage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const maintenancePlans = [
    {
      id: "basic",
      name: "Basic Plan",
      price: "$99",
      period: "/month",
      description: "Essential maintenance for small homes and apartments",
      features: [
        "Quarterly electrical inspections",
        "Basic outlet and switch testing",
        "Circuit breaker checks",
        "Safety report provided",
        "Priority scheduling",
        "10% discount on repairs",
      ],
      popular: false,
    },
    {
      id: "standard",
      name: "Standard Plan",
      price: "$179",
      period: "/month",
      description: "Comprehensive maintenance for most homes",
      features: [
        "Monthly electrical inspections",
        "Complete electrical system testing",
        "GFCI and AFCI testing",
        "Lighting system maintenance",
        "Panel and wiring inspection",
        "Detailed maintenance reports",
        "24/7 emergency support",
        "15% discount on repairs",
      ],
      popular: true,
    },
    {
      id: "premium",
      name: "Premium Plan",
      price: "$299",
      period: "/month",
      description: "Complete electrical care for large homes and businesses",
      features: [
        "Bi-weekly electrical inspections",
        "Advanced diagnostic testing",
        "Preventive maintenance program",
        "Smart home system monitoring",
        "Solar system maintenance (if applicable)",
        "Comprehensive safety audits",
        "Priority emergency response",
        "20% discount on all services",
        "Annual electrical upgrade consultation",
      ],
      popular: false,
    },
  ]

  const maintenanceChecklist = [
    { category: "Electrical Panel", items: ["Circuit breaker testing", "Panel inspection", "Load analysis"] },
    { category: "Outlets & Switches", items: ["GFCI testing", "Outlet functionality", "Switch operation"] },
    { category: "Lighting", items: ["Fixture inspection", "Bulb replacement", "Dimmer testing"] },
    { category: "Safety Systems", items: ["Smoke detector testing", "Carbon monoxide testing", "Emergency lighting"] },
    { category: "Wiring", items: ["Wire condition check", "Connection tightening", "Insulation inspection"] },
  ]

  const whyMaintenance = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safety First",
      description: "Regular maintenance prevents electrical hazards and keeps your family safe.",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Energy Efficiency",
      description: "Well-maintained electrical systems operate more efficiently, reducing energy costs.",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Prevent Downtime",
      description: "Catch issues early before they become costly emergency repairs.",
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Extend Lifespan",
      description: "Regular maintenance extends the life of your electrical components and systems.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge className="electric-glow">Maintenance Plans</Badge>
            <h1 className="text-4xl lg:text-5xl font-electric font-bold text-balance">
              <span className="electric-text">Preventive Maintenance</span>
              <br />
              Plans
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Keep your electrical systems running safely and efficiently with our comprehensive maintenance plans.
              Prevent costly repairs and ensure your family's safety with regular professional inspections.
            </p>
          </div>
        </div>
      </section>

      {/* Why Maintenance Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">Why Choose Maintenance</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              Why <span className="electric-text">Maintenance Matters</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyMaintenance.map((reason, index) => (
              <Card key={index} className="text-center p-6 hover:electric-glow transition-all duration-300">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">{reason.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
                <p className="text-muted-foreground text-sm">{reason.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Plans */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">Choose Your Plan</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              <span className="electric-text">Maintenance Plans</span> for Every Need
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Select the maintenance plan that best fits your property size and electrical needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {maintenancePlans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative overflow-hidden transition-all duration-300 hover:electric-glow ${
                  plan.popular ? "ring-2 ring-primary electric-glow" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground px-4 py-1 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-electric">{plan.name}</CardTitle>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold electric-text">
                      {plan.price}
                      <span className="text-lg text-muted-foreground">{plan.period}</span>
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.popular ? "electric-glow" : ""}`}
                    variant={plan.popular ? "default" : "outline"}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    Choose {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Checklist */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">What We Check</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              Comprehensive <span className="electric-text">Maintenance Checklist</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {maintenanceChecklist.map((category, index) => (
              <Card key={index} className="hover:electric-glow transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <span>{category.category}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">FAQ</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              Frequently Asked <span className="electric-text">Questions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                question: "How often should I have electrical maintenance?",
                answer:
                  "We recommend annual maintenance for most homes, with more frequent inspections for older properties or those with heavy electrical usage.",
              },
              {
                question: "What's included in a maintenance visit?",
                answer:
                  "Our comprehensive inspection includes testing all outlets, switches, circuit breakers, and safety devices, plus a detailed report of findings.",
              },
              {
                question: "Can I cancel my maintenance plan anytime?",
                answer:
                  "Yes, our maintenance plans are flexible. You can cancel or modify your plan with 30 days notice.",
              },
              {
                question: "Do you offer emergency services for plan members?",
                answer:
                  "Yes, all maintenance plan members receive priority emergency service with reduced rates for repairs.",
              },
            ].map((faq, index) => (
              <Card key={index} className="p-6 hover:electric-glow transition-all duration-300">
                <h3 className="font-semibold mb-3">{faq.question}</h3>
                <p className="text-muted-foreground text-sm">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-primary-foreground text-balance">
              Ready to Protect Your Investment?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty">
              Start your maintenance plan today and enjoy peace of mind knowing your electrical systems are in expert
              hands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <Phone className="mr-2 h-5 w-5" />
                Call (555) 123-4567
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                Start Your Plan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
