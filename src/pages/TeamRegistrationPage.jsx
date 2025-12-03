import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { useUser } from "@/context/UserContext"
import { Plus, Trash2, Users, ArrowRight } from "lucide-react"

const TeamRegistrationPage = () => {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { setTeam } = useUser()
  
  const [teamName, setTeamName] = useState("")
  const [members, setMembers] = useState([""]) 

  const handleMemberChange = (index, value) => {
    const newMembers = [...members]
    newMembers[index] = value
    setMembers(newMembers)
  }

  const addMember = () => {
    if (members.length < 4) {
      setMembers([...members, ""])
    } else {
      toast({
        variant: "destructive",
        title: "Limit Reached",
        description: "Maximum 4 team members allowed.",
      })
    }
  }

  const removeMember = (index) => {
    const newMembers = members.filter((_, i) => i !== index)
    setMembers(newMembers)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!teamName.trim()) {
      toast({
        variant: "destructive",
        title: "Missing Team Name",
        description: "Please enter a cool name for your team.",
      })
      return
    }

    const validMembers = members.filter(m => m.trim() !== "")
    if (validMembers.length === 0) {
      toast({
        variant: "destructive",
        title: "No Members",
        description: "Please add at least one team member.",
      })
      return
    }

    setTeam({ name: teamName, members: validMembers })
    
    toast({
      title: "Team Registered! 🚀",
      description: "Your squad is ready. Let's pick an event.",
    })

    navigate("/events")
  }

  return (
    <div className="container max-w-lg mx-auto py-20 px-4 animate-fade-in">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Build Your Squad</h1>
        <p className="text-muted-foreground">Step 2 of 3: Team Details</p>
      </div>

      <Card className="border-white/10 shadow-2xl shadow-primary/5 backdrop-blur-sm bg-card/50">
        <CardHeader>
          <CardTitle className="text-2xl">Team Information</CardTitle>
          <CardDescription>Create your team and add members (Max 4).</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="teamName">Team Name</Label>
              <div className="relative">
                <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="teamName" 
                  placeholder="The Avengers" 
                  value={teamName} 
                  onChange={(e) => setTeamName(e.target.value)} 
                  className="pl-10 h-11 bg-secondary/30 border-white/10 focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Team Members</Label>
                <span className="text-xs text-muted-foreground">{members.length}/4 Members</span>
              </div>
              
              <div className="space-y-3">
                {members.map((member, index) => (
                  <div key={index} className="flex gap-2 animate-slide-in-right" style={{ animationDelay: `${index * 100}ms` }}>
                    <Input 
                      placeholder={`Member ${index + 1} Name`}
                      value={member}
                      onChange={(e) => handleMemberChange(index, e.target.value)}
                      className="h-11 bg-secondary/30 border-white/10 focus:border-primary/50 transition-colors"
                    />
                    {members.length > 1 && (
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="icon"
                        onClick={() => removeMember(index)}
                        className="h-11 w-11 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              
              {members.length < 4 && (
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={addMember}
                  className="w-full border-dashed border-primary/30 hover:border-primary/60 hover:bg-primary/5 h-10"
                >
                  <Plus className="mr-2 h-4 w-4" /> Add Another Member
                </Button>
              )}
            </div>

            <Button type="submit" className="w-full h-11 text-base shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all mt-4">
              Register Team & Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default TeamRegistrationPage
