import React from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, ArrowRight, Zap, Users, Trophy } from "lucide-react"

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] -z-10" />

        <div className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Registration Open for 2025
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
            Build the Future at <br />
            <span className="bg-gradient-to-r from-primary via-blue-500 to-purple-600 bg-clip-text text-transparent">
              EventHorizon 2025
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Join the world's most innovative minds for 24 hours of coding, networking, and breakthrough technology.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link to="/register">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-105">
                Register Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/events">
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-primary/20 hover:bg-primary/5 backdrop-blur-sm">
                Explore Events
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 pt-12 text-sm font-medium text-muted-foreground">
            <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-full border border-white/5">
              <Calendar className="h-4 w-4 text-primary" />
              <span>December 15-16, 2025</span>
            </div>
            <div className="flex items-center gap-2 bg-secondary/50 px-4 py-2 rounded-full border border-white/5">
              <MapPin className="h-4 w-4 text-primary" />
              <span>IIIT Hyderabad, Gachibowli</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 px-4 bg-secondary/30 border-t border-white/5">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Why Attend?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Experience a tech event like never before with world-class sessions and competitions.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Zap className="h-8 w-8 text-yellow-500" />,
                title: "Expert Talks", 
                desc: "Learn from industry leaders and visionaries sharing the latest trends." 
              },
              { 
                icon: <Trophy className="h-8 w-8 text-primary" />,
                title: "Hackathons", 
                desc: "Compete in 24-hour coding challenges with massive prize pools." 
              },
              { 
                icon: <Users className="h-8 w-8 text-green-500" />,
                title: "Networking", 
                desc: "Connect with thousands of peers, mentors, and potential employers." 
              },
            ].map((item, i) => (
              <div key={i} className="group relative bg-card p-8 rounded-2xl border border-white/5 hover:border-primary/20 transition-all hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
                <div className="mb-6 bg-secondary/50 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
