import React from "react"
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import { UserProvider } from "@/context/UserContext"
import { Toaster } from "@/components/ui/toaster"
import Navbar from "@/components/Navbar"
import LandingPage from "@/pages/LandingPage"
import RegistrationPage from "@/pages/RegistrationPage"
import TeamRegistrationPage from "@/pages/TeamRegistrationPage"
import EventSelectionPage from "@/pages/EventSelectionPage"
import PaymentPage from "@/pages/PaymentPage"
import ChatbotPage from "@/pages/ChatbotPage"

const Layout = ({ children }) => {
  const location = useLocation()
  // Hide navbar on chatbot page for full immersion or keep it?
  // User asked for "WhatsApp-green header" in chatbot, so maybe hide main navbar or keep it.
  // The chatbot UI has its own header.
  // Let's hide the main navbar on /event-chatbot to make it look like a standalone app/chat.
  const showNavbar = location.pathname !== "/event-chatbot"

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      {showNavbar && <Navbar />}
      <main className={showNavbar ? "container mx-auto py-6" : "h-screen"}>
        {children}
      </main>
      <Toaster />
    </div>
  )
}

function App() {
  return (
    <UserProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<RegistrationPage />} />
            <Route path="/team-register" element={<TeamRegistrationPage />} />
            <Route path="/events" element={<EventSelectionPage />} />
            <Route path="/pay" element={<PaymentPage />} />
            <Route path="/event-chatbot" element={<ChatbotPage />} />
          </Routes>
        </Layout>
      </Router>
    </UserProvider>
  )
}

export default App
