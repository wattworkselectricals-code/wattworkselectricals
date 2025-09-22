"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, Users } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    emergency: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus("success")
      setFormData({ name: "", email: "", phone: "", service: "", message: "", emergency: false })
    }, 2000)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: ["(555) 123-4567", "24/7 Emergency Line"],
      action: "Call Now",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: ["info@wattworks.com", "emergency@wattworks.com"],
      action: "Send Email",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Address",
      details: ["123 Electric Avenue", "Cityville, ST 12345"],
      action: "Get Directions",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Hours",
      details: ["Mon-Fri: 7AM-6PM", "Emergency: 24/7"],
      action: "Schedule Service",
    },
  ]

  const serviceAreas = [
    "Cityville",
    "Townsburg",
    "Villageton",
    "Suburbia",
    "Metro Heights",
    "Riverside",
    "Hillcrest",
    "Downtown District",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge className="electric-glow">Contact Us</Badge>
            <h1 className="text-4xl lg:text-5xl font-electric font-bold text-balance">
              Get in <span className="electric-text">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Ready to power up your property? Contact our expert team for a free consultation, emergency service, or to
              schedule your electrical project today.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center p-6 hover:electric-glow transition-all duration-300">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">{info.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{info.title}</h3>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-muted-foreground text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="electric-glow bg-transparent">
                  {info.action}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8 electric-glow">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-electric">Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours (or immediately for emergencies).
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitStatus === "success" ? (
                  <div className="text-center space-y-4">
                    <CheckCircle className="h-16 w-16 text-primary mx-auto" />
                    <h3 className="text-xl font-semibold">Message Sent Successfully!</h3>
                    <p className="text-muted-foreground">
                      Thank you for contacting us. We'll get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setSubmitStatus("idle")} className="electric-glow">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service Needed</Label>
                      <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wiring">Electrical Wiring</SelectItem>
                          <SelectItem value="installation">Installation & Repairs</SelectItem>
                          <SelectItem value="lighting">Lighting Solutions</SelectItem>
                          <SelectItem value="solar">Solar Installation</SelectItem>
                          <SelectItem value="maintenance">Maintenance Plan</SelectItem>
                          <SelectItem value="emergency">Emergency Service</SelectItem>
                          <SelectItem value="inspection">Safety Inspection</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        required
                        placeholder="Please describe your electrical needs or project details..."
                        rows={4}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="emergency"
                        checked={formData.emergency}
                        onCheckedChange={(checked) => handleInputChange("emergency", checked as boolean)}
                      />
                      <Label htmlFor="emergency" className="text-sm">
                        This is an emergency (we'll contact you immediately)
                      </Label>
                    </div>

                    <Button type="submit" className="w-full electric-glow" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      * Required fields. We respect your privacy and will never share your information.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Map & Additional Info */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <Card className="overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <MapPin className="h-12 w-12 text-primary mx-auto" />
                    <p className="text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">123 Electric Avenue, Cityville, ST 12345</p>
                  </div>
                </div>
              </Card>

              {/* Service Areas */}
              <Card className="p-6">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>Service Areas</span>
                  </CardTitle>
                  <CardDescription>We proudly serve the following areas:</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {serviceAreas.map((area, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm">{area}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Notice */}
              <Card className="p-6 border-secondary bg-secondary/5">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-secondary mb-2">Emergency Services Available</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Electrical emergencies can't wait. We offer 24/7 emergency services for power outages, electrical
                      hazards, and urgent repairs.
                    </p>
                    <Button variant="outline" size="sm" className="border-secondary text-secondary bg-transparent">
                      <Phone className="mr-2 h-4 w-4" />
                      Emergency: (555) 123-4567
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">FAQ</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              Common <span className="electric-text">Questions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                question: "How quickly can you respond to emergencies?",
                answer:
                  "We offer 24/7 emergency service and typically respond within 1-2 hours for urgent electrical issues.",
              },
              {
                question: "Do you provide free estimates?",
                answer:
                  "Yes, we provide free estimates for all non-emergency electrical work. Emergency service calls have a standard diagnostic fee.",
              },
              {
                question: "Are you licensed and insured?",
                answer:
                  "Absolutely. We are fully licensed, bonded, and insured. All our electricians are certified professionals.",
              },
              {
                question: "What areas do you serve?",
                answer:
                  "We serve Cityville and surrounding areas within a 50-mile radius. Contact us to confirm service in your area.",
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

      <Footer />
    </div>
  )
}
