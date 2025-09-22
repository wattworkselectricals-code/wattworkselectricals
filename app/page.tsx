import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Shield, Clock, Users, Wrench, Sun, CheckCircle, Star, ArrowRight, Phone } from "lucide-react"
import AnimatedCounter from "@/components/animated-counter"
import LightningAnimation from "@/components/lightning-animation"
import FloatingElements from "@/components/floating-elements"
import ScrollReveal from "@/components/scroll-reveal"

export default function HomePage() {
  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Electrical Wiring",
      description: "Complete wiring solutions for homes and businesses with safety-first approach.",
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Installation & Repairs",
      description: "Expert installation and repair services for all your electrical needs.",
    },
    {
      icon: <Sun className="h-8 w-8" />,
      title: "Solar Installation",
      description: "Eco-friendly solar panel installation to reduce your energy costs.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safety Inspections",
      description: "Comprehensive electrical safety inspections and certifications.",
    },
  ]

  const features = [
    { icon: <Shield className="h-5 w-5" />, text: "Licensed & Insured" },
    { icon: <Clock className="h-5 w-5" />, text: "24/7 Emergency Service" },
    { icon: <Users className="h-5 w-5" />, text: "Expert Technicians" },
    { icon: <CheckCircle className="h-5 w-5" />, text: "Quality Guaranteed" },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "WattWorks did an amazing job rewiring our entire home. Professional, clean, and on time!",
    },
    {
      name: "Mike Chen",
      rating: 5,
      text: "Their solar installation service saved us hundreds on our energy bill. Highly recommended!",
    },
    {
      name: "Lisa Rodriguez",
      rating: 5,
      text: "Fast emergency service when our power went out. They had us back up and running in no time.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20 lg:py-32 overflow-hidden">
        <LightningAnimation />
        <FloatingElements />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="electric-glow animate-pulse">Professional Electrical Services</Badge>
                  <h1 className="text-4xl lg:text-6xl font-electric font-bold text-balance">
                    <span className="electric-text">Powering Your Home</span>
                    <br />
                    <span className="text-foreground">with Trust</span>
                  </h1>
                  <p className="text-xl text-muted-foreground text-pretty max-w-lg">
                    Expert electrical services including wiring, installation, repairs, maintenance, and solar
                    solutions. Licensed, insured, and trusted by thousands of customers.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="electric-glow text-lg px-8 hover:scale-105 transition-transform duration-200"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now: (555) 123-4567
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 bg-transparent hover:scale-105 transition-transform duration-200"
                  >
                    Get Free Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {features.map((feature, index) => (
                    <ScrollReveal key={index} delay={index * 100}>
                      <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-200">
                        <div className="text-primary">{feature.icon}</div>
                        <span className="text-sm font-medium">{feature.text}</span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="relative">
                <div className="relative bg-card rounded-2xl p-8 electric-glow hover:scale-105 transition-transform duration-300">
                  <img
                    src="/professional-electrician-working-on-electrical-pan.jpg"
                    alt="Professional electrician at work"
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-bold electric-glow animate-pulse">
                    24/7 Service
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center space-y-4 mb-16">
              <Badge className="electric-glow">Our Services</Badge>
              <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
                Complete <span className="electric-text">Electrical Solutions</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                From simple repairs to complex installations, we provide comprehensive electrical services for
                residential and commercial properties.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ScrollReveal key={index} delay={index * 150}>
                <Card className="group hover:shadow-lg transition-all duration-300 hover:electric-glow hover:scale-105">
                  <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 group-hover:scale-110">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={600}>
            <div className="text-center mt-12">
              <Button
                size="lg"
                variant="outline"
                className="electric-glow bg-transparent hover:scale-105 transition-transform duration-200"
              >
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="electric-glow">Why Choose WattWorks</Badge>
                  <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
                    <span className="electric-text">Trusted</span> by Thousands of Customers
                  </h2>
                  <p className="text-lg text-muted-foreground text-pretty">
                    With over 15 years of experience, we've built a reputation for excellence, safety, and reliability
                    in electrical services.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { title: "Licensed & Certified", desc: "Fully licensed electricians with ongoing training" },
                    { title: "Quality Guarantee", desc: "100% satisfaction guarantee on all work" },
                    { title: "Emergency Service", desc: "24/7 emergency electrical services available" },
                    { title: "Competitive Pricing", desc: "Fair, transparent pricing with no hidden fees" },
                  ].map((item, index) => (
                    <ScrollReveal key={index} delay={index * 100}>
                      <div className="space-y-2 hover:scale-105 transition-transform duration-200">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-primary" />
                          <span className="font-semibold">{item.title}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>

                <Button size="lg" className="electric-glow hover:scale-105 transition-transform duration-200">
                  Get Your Free Estimate
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <Card className="text-center p-6 hover:electric-glow transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-bold electric-text">
                      <AnimatedCounter end={15} suffix="+" />
                    </div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </Card>
                  <Card className="text-center p-6 hover:electric-glow transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-bold electric-text">
                      <AnimatedCounter end={5000} suffix="+" />
                    </div>
                    <div className="text-sm text-muted-foreground">Happy Customers</div>
                  </Card>
                </div>
                <div className="space-y-4 mt-8">
                  <Card className="text-center p-6 hover:electric-glow transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-bold electric-text">24/7</div>
                    <div className="text-sm text-muted-foreground">Emergency Service</div>
                  </Card>
                  <Card className="text-center p-6 hover:electric-glow transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-bold electric-text">
                      <AnimatedCounter end={100} suffix="%" />
                    </div>
                    <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                  </Card>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center space-y-4 mb-16">
              <Badge className="electric-glow">Customer Reviews</Badge>
              <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
                What Our <span className="electric-text">Customers Say</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index} delay={index * 200}>
                <Card className="p-6 hover:electric-glow transition-all duration-300 hover:scale-105">
                  <div className="space-y-4">
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                    <div className="font-semibold">- {testimonial.name}</div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal>
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-electric font-bold text-primary-foreground text-balance">
                Ready to Power Up Your Property?
              </h2>
              <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty">
                Get a free consultation and quote for your electrical project. Our expert team is ready to help you with
                safe, reliable electrical solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8 hover:scale-105 transition-transform duration-200"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call (555) 123-4567
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent hover:scale-105 transition-all duration-200"
                >
                  Schedule Online
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
