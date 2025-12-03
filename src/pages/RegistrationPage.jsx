import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { useUser } from "@/context/UserContext"
import { User, Mail, Phone, School, ArrowRight } from "lucide-react"

const RegistrationPage = () => {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { setUser } = useUser()
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.phone || !formData.college) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill in all fields to proceed.",
      })
      return
    }

    setUser(formData)
    setIsSubmitted(true)
    
    toast({
      title: "Registration Successful! 🎉",
      description: "Welcome aboard. Let's set up your team next.",
    })
  }

  return (
    <div className="container max-w-lg mx-auto py-20 px-4 animate-fade-in">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Join the Event</h1>
        <p className="text-muted-foreground">Step 1 of 3: Participant Details</p>
      </div>

      <Card className="border-white/10 shadow-2xl shadow-primary/5 backdrop-blur-sm bg-card/50">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>Enter your personal details to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="name" 
                  name="name" 
                  placeholder="John Doe" 
                  value={formData.name} 
                  onChange={handleChange} 
                  disabled={isSubmitted}
                  className="pl-10 h-11 bg-secondary/30 border-white/10 focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  placeholder="john@example.com" 
                  value={formData.email} 
                  onChange={handleChange} 
                  disabled={isSubmitted}
                  className="pl-10 h-11 bg-secondary/30 border-white/10 focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="phone" 
                  name="phone" 
                  type="tel" 
                  placeholder="+91 98765 43210" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  disabled={isSubmitted}
                  className="pl-10 h-11 bg-secondary/30 border-white/10 focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="college">College / Organization</Label>
              <div className="relative">
                <School className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="college" 
                  name="college" 
                  placeholder="University of Technology" 
                  value={formData.college} 
                  onChange={handleChange} 
                  disabled={isSubmitted}
                  className="pl-10 h-11 bg-secondary/30 border-white/10 focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
            
            {!isSubmitted && (
              <Button type="submit" className="w-full h-11 text-base shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                Register & Continue
              </Button>
            )}
          </form>
        </CardContent>
        {isSubmitted && (
          <CardFooter className="bg-primary/5 pt-6">
            <Button 
              className="w-full h-11 text-base" 
              onClick={() => navigate("/team-register")}
            >
              Continue to Team Setup <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}

export default RegistrationPage
