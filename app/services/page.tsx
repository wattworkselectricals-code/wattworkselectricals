import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Zap,
  Wrench,
  Sun,
  Shield,
  Home,
  Building,
  Lightbulb,
  Fan,
  Plug,
  Battery,
  ArrowRight,
  CheckCircle,
  Phone,
} from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: <Zap className="h-12 w-12" />,
      title: "Electrical Wiring",
      description: "Complete wiring solutions for new construction, renovations, and upgrades.",
      features: ["New home wiring", "Rewiring services", "Code compliance", "Safety inspections"],
      price: "Starting at $150/hour",
    },
    {
      icon: <Wrench className="h-12 w-12" />,
      title: "Installation & Repairs",
      description: "Expert installation and repair services for all electrical components.",
      features: ["Outlet installation", "Switch repairs", "Circuit breaker replacement", "Emergency repairs"],
      price: "Starting at $120/hour",
    },
    {
      icon: <Lightbulb className="h-12 w-12" />,
      title: "Lighting Solutions",
      description: "Professional lighting design and installation for indoor and outdoor spaces.",
      features: ["LED lighting", "Landscape lighting", "Smart lighting systems", "Fixture installation"],
      price: "Starting at $100/hour",
    },
    {
      icon: <Fan className="h-12 w-12" />,
      title: "Fan & Appliance Service",
      description: "Installation, repair, and maintenance of ceiling fans and electrical appliances.",
      features: ["Ceiling fan installation", "Appliance wiring", "Motor repairs", "Maintenance service"],
      price: "Starting at $90/hour",
    },
    {
      icon: <Sun className="h-12 w-12" />,
      title: "Solar Installation",
      description: "Eco-friendly solar panel installation to reduce your energy costs.",
      features: ["Solar panel installation", "Battery storage", "Grid connection", "Maintenance plans"],
      price: "Free consultation",
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Safety Inspections",
      description: "Comprehensive electrical safety inspections and code compliance checks.",
      features: ["Home inspections", "Commercial audits", "Code compliance", "Safety certifications"],
      price: "Starting at $200",
    },
    {
      icon: <Plug className="h-12 w-12" />,
      title: "Panel Upgrades",
      description: "Electrical panel upgrades and circuit breaker installations for modern needs.",
      features: ["Panel replacement", "Circuit additions", "Load calculations", "Code updates"],
      price: "Starting at $800",
    },
    {
      icon: <Battery className="h-12 w-12" />,
      title: "Emergency Services",
      description: "24/7 emergency electrical services for urgent repairs and power outages.",
      features: ["Power restoration", "Emergency repairs", "Safety hazard removal", "24/7 availability"],
      price: "Emergency rates apply",
    },
  ]

  const serviceAreas = [
    { icon: <Home className="h-6 w-6" />, title: "Residential", description: "Homes, apartments, condos" },
    { icon: <Building className="h-6 w-6" />, title: "Commercial", description: "Offices, retail, restaurants" },
    { icon: <Wrench className="h-6 w-6" />, title: "Industrial", description: "Warehouses, factories, plants" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge className="electric-glow">Our Services</Badge>
            <h1 className="text-4xl lg:text-5xl font-electric font-bold text-balance">
              Complete <span className="electric-text">Electrical Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              From simple repairs to complex installations, we provide comprehensive electrical services for
              residential, commercial, and industrial properties with safety and quality as our top priorities.
            </p>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceAreas.map((area, index) => (
              <Card key={index} className="text-center p-6 hover:electric-glow transition-all duration-300">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">{area.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{area.title}</h3>
                <p className="text-muted-foreground">{area.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:electric-glow">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-border">
                    <div className="text-sm font-semibold text-primary mb-3">{service.price}</div>
                    <Button className="w-full electric-glow" size="sm">
                      Get Quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">Our Process</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              How We <span className="electric-text">Work</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Consultation", description: "Free consultation and assessment of your needs" },
              { step: "2", title: "Quote", description: "Detailed quote with transparent pricing" },
              { step: "3", title: "Installation", description: "Professional installation by certified electricians" },
              { step: "4", title: "Follow-up", description: "Quality check and ongoing support" },
            ].map((process, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold electric-glow">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold">{process.title}</h3>
                <p className="text-muted-foreground">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-primary-foreground text-balance">
              Need Electrical Services?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty">
              Contact us today for a free consultation and quote. Our expert team is ready to help with all your
              electrical needs.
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
                Get Free Quote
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
