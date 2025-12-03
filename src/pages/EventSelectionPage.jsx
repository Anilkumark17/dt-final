import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useToast } from "@/components/ui/use-toast"
import { useUser } from "@/context/UserContext"
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle2 } from "lucide-react"

import hackathonImage from "@/assets/hackathon_banner.png"

const events = [
  {
    id: 1,
    title: "Hackathon 2025",
    date: "Oct 15, 2025",
    time: "24 Hours",
    location: "Hall A",
    price: 499,
    description: "A 24-hour coding marathon to build innovative solutions for real-world problems.",
    image: hackathonImage,
    tags: ["Coding", "Innovation", "24h"],
  },
  {
    id: 2,
    title: "AI Summit",
    date: "Oct 16, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "Auditorium",
    price: 299,
    description: "Explore the future of Artificial Intelligence with industry experts and keynotes.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    tags: ["AI", "Tech Talk", "Future"],
  },
  {
    id: 3,
    title: "Cyber Security Workshop",
    date: "Oct 16, 2025",
    time: "10:00 AM - 2:00 PM",
    location: "Lab 3",
    price: 199,
    description: "Hands-on workshop on ethical hacking and digital defense strategies.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    tags: ["Security", "Workshop", "Hands-on"],
  },
]

const EventSelectionPage = () => {
  const navigate = useNavigate()
  const { setSelectedEvent, user, team } = useUser()
  const [selectedEventDetails, setSelectedEventDetails] = useState(null)

  const handleSelectEvent = (event) => {
    setSelectedEventDetails(event)
  }

  const { toast } = useToast()

  const handleProceed = () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Registration Required",
        description: "Please register before proceeding to payment.",
      })
      navigate("/register")
      return
    }
    
    if (selectedEventDetails) {
      setSelectedEvent(selectedEventDetails)
      navigate("/pay")
    }
  }

  return (
    <div className="container mx-auto py-20 px-4 animate-fade-in">
      <div className="mb-12 text-center space-y-4">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
          Choose Your Arena
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Select an event to participate in. Whether you're a coder, a thinker, or a defender, we have something for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <Card key={event.id} className="group overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4 flex gap-2">
                {event.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-medium px-2 py-1 rounded-full bg-primary/20 text-primary border border-primary/10 backdrop-blur-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl font-bold">{event.title}</CardTitle>
                <span className="text-lg font-bold text-primary">₹{event.price}</span>
              </div>
              <CardDescription className="line-clamp-2 mt-2">
                {event.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" /> {event.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> {event.time}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> {event.location}
              </div>
            </CardContent>

            <CardFooter>
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    className="w-full bg-secondary/50 text-white hover:bg-primary hover:text-primary-foreground transition-all opacity-0 group-hover:opacity-100 duration-300"
                    onClick={() => handleSelectEvent(event)}
                  >
                    View Details
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] border-white/10 bg-background/95 backdrop-blur-xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">{selectedEventDetails?.title}</DialogTitle>
                    <DialogDescription>Event Details & Confirmation</DialogDescription>
                  </DialogHeader>
                  
                  <ScrollArea className="max-h-[60vh] pr-4">
                    <div className="space-y-6 py-4">
                      <img 
                        src={selectedEventDetails?.image} 
                        alt={selectedEventDetails?.title} 
                        className="w-full h-48 object-cover rounded-xl shadow-md"
                      />
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold text-lg">Description</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {selectedEventDetails?.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 bg-secondary/30 p-4 rounded-xl border border-white/5">
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">Date</p>
                          <p className="font-medium">{selectedEventDetails?.date}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">Time</p>
                          <p className="font-medium">{selectedEventDetails?.time}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">Venue</p>
                          <p className="font-medium">{selectedEventDetails?.location}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider">Entry Fee</p>
                          <p className="font-bold text-primary text-lg">₹{selectedEventDetails?.price}</p>
                        </div>
                      </div>

                      <div className="space-y-3 border-t border-white/10 pt-4">
                        <h4 className="font-semibold flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" /> Registration Summary
                        </h4>
                        <div className="text-sm space-y-1 text-muted-foreground pl-6">
                          <p>Participant: <span className="text-foreground">{user?.name}</span></p>
                          {team?.name && <p>Team: <span className="text-foreground">{team.name}</span> ({team.members.length} members)</p>}
                        </div>
                      </div>
                    </div>
                  </ScrollArea>

                  <DialogFooter>
                    <Button onClick={handleProceed} className="w-full h-12 text-lg shadow-lg shadow-primary/20">
                      Proceed to Payment <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default EventSelectionPage
