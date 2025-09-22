import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Zap,
  Shield,
  Users,
  Award,
  CheckCircle,
  Clock,
  Phone,
  ArrowRight,
  Star,
  Target,
  Eye,
  Heart,
} from "lucide-react"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "John Martinez",
      role: "Master Electrician & Founder",
      experience: "20+ years",
      certifications: ["Licensed Master Electrician", "Solar Installation Certified", "Safety Inspector"],
      image: "/professional-electrician-headshot.jpg",
    },
    {
      name: "Sarah Chen",
      role: "Senior Electrician",
      experience: "15+ years",
      certifications: ["Licensed Electrician", "Commercial Specialist", "Emergency Response Certified"],
      image: "/female-electrician-professional-headshot.jpg",
    },
    {
      name: "Mike Rodriguez",
      role: "Solar Installation Specialist",
      experience: "12+ years",
      certifications: ["Solar PV Installer", "Battery Storage Expert", "Green Energy Certified"],
      image: "/solar-technician-professional-headshot.jpg",
    },
    {
      name: "Lisa Thompson",
      role: "Project Manager",
      experience: "10+ years",
      certifications: ["Project Management Professional", "Safety Coordinator", "Customer Service Excellence"],
      image: "/project-manager-professional-headshot.jpg",
    },
  ]

  const certifications = [
    { name: "Licensed & Bonded", icon: <Shield className="h-6 w-6" /> },
    { name: "NECA Member", icon: <Award className="h-6 w-6" /> },
    { name: "BBB A+ Rating", icon: <Star className="h-6 w-6" /> },
    { name: "OSHA Certified", icon: <CheckCircle className="h-6 w-6" /> },
    { name: "Solar Certified", icon: <Zap className="h-6 w-6" /> },
    { name: "Emergency Services", icon: <Clock className="h-6 w-6" /> },
  ]

  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safety First",
      description: "We prioritize safety in every project, following strict safety protocols and industry standards.",
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Quality Work",
      description: "We deliver high-quality electrical work that meets and exceeds industry standards.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Customer Focus",
      description: "Our customers are at the heart of everything we do, ensuring complete satisfaction.",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Reliability",
      description: "We show up on time, complete projects as promised, and stand behind our work.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="electric-glow">About WattWorks</Badge>
              <h1 className="text-4xl lg:text-5xl font-electric font-bold text-balance">
                <span className="electric-text">Powering Communities</span>
                <br />
                Since 2009
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                For over 15 years, WattWorks Electricals has been the trusted choice for electrical services in our
                community. We combine expertise, reliability, and exceptional customer service to power your world
                safely and efficiently.
              </p>
              <Button size="lg" className="electric-glow">
                <Phone className="mr-2 h-5 w-5" />
                Contact Us Today
              </Button>
            </div>
            <div className="relative">
              <img
                src="/electrical-team-working-together-professional.jpg"
                alt="WattWorks team at work"
                className="w-full h-auto rounded-2xl electric-glow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:electric-glow transition-all duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-electric">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To provide safe, reliable, and innovative electrical solutions that power our community's growth while
                  maintaining the highest standards of quality and customer service.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:electric-glow transition-all duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-electric">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To be the leading electrical service provider in our region, known for innovation, sustainability, and
                  unwavering commitment to customer satisfaction.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:electric-glow transition-all duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-electric">Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Safety, integrity, excellence, and community. These core values guide every decision we make and every
                  service we provide to our valued customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">Why Choose Us</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              What Sets Us <span className="electric-text">Apart</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:electric-glow transition-all duration-300">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">Our Team</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              Meet Our <span className="electric-text">Expert Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our certified electricians bring decades of combined experience and expertise to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:electric-glow transition-all duration-300">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader className="text-center">
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                  <div className="text-sm text-muted-foreground">{member.experience}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {member.certifications.map((cert, certIndex) => (
                      <li key={certIndex} className="flex items-center space-x-2 text-xs">
                        <CheckCircle className="h-3 w-3 text-primary flex-shrink-0" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="electric-glow">Certifications & Awards</Badge>
            <h2 className="text-3xl lg:text-4xl font-electric font-bold text-balance">
              <span className="electric-text">Trusted</span> & Certified
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center p-6 hover:electric-glow transition-all duration-300">
                <div className="mx-auto text-primary mb-3">{cert.icon}</div>
                <div className="text-sm font-medium">{cert.name}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "15+", label: "Years in Business" },
              { number: "5000+", label: "Happy Customers" },
              { number: "10000+", label: "Projects Completed" },
              { number: "24/7", label: "Emergency Service" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold electric-text mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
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
              Ready to Work with the Best?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty">
              Join thousands of satisfied customers who trust WattWorks Electricals for all their electrical needs.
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
                Get Free Consultation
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
