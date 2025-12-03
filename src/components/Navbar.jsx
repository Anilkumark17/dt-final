import React from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useUser } from "@/context/UserContext"
import { Sparkles } from "lucide-react"

const Navbar = () => {
  const { user, logout } = useUser()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <nav className="border-b border-white/10 bg-background/80 backdrop-blur-md sticky top-0 z-50 w-full transition-all duration-300">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary via-blue-400 to-purple-500 bg-clip-text text-transparent">
            EventHorizon
          </span>
        </Link>
        <div className="flex items-center space-x-6">
          {user ? (
            <>
              <span className="text-sm font-medium text-muted-foreground hidden sm:inline-block">
                Welcome, <span className="text-foreground">{user.name}</span>
              </span>
              <Button variant="ghost" onClick={handleLogout} className="hover:bg-destructive/10 hover:text-destructive">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/register">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Register</Button>
              </Link>
              <Link to="/events">
                <Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-105">
                  Explore Events
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
