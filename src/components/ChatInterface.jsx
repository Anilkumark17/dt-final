import React, { useState, useEffect, useRef } from "react"
import { useUser } from "@/context/UserContext"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Phone, ArrowLeft, Paperclip, Smile, Video, MoreVertical, Mic, CheckCheck } from "lucide-react"
import { useNavigate } from "react-router-dom"

const ChatInterface = () => {
  const { user, paymentStatus } = useUser()
  const navigate = useNavigate()
  const scrollRef = useRef(null)
  
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const initialMessages = []
    
    if (paymentStatus === "paid") {
      initialMessages.push({
        id: 1,
        text: `Payment Successful! 🎉 Thank you, ${user?.name || "Participant"}. Here is your event QR code.`,
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })
      initialMessages.push({
        id: 2,
        text: "QR_CODE_IMAGE", // Special marker for QR code
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isImage: true,
        imageUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=EventRegistrationConfirmed",
      })
      initialMessages.push({
        id: 3,
        text: "You can now ask me any questions regarding the event.",
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })
    } else {
      initialMessages.push({
        id: 1,
        text: `Hello ${user?.name || "there"}! 👋 How can I assist you regarding the event?`,
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })
    }
    setMessages(initialMessages)
  }, [paymentStatus, user?.name])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, isTyping])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const newMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, newMessage])
    setInputValue("")
    setIsTyping(true)

    // Bot logic
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue.toLowerCase())
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: botResponse,
          sender: "bot",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
      setIsTyping(false)
    }, 800)
  }

  const getBotResponse = (input) => {
    const lowerInput = input.toLowerCase()

    // Greetings
    if (["hi", "hello", "hey", "greetings"].some(w => lowerInput.includes(w))) {
      return "Hello! I can help you with Hackathon 2025, AI Summit, and Cyber Security Workshop. What would you like to know?"
    }

    // Detect Event
    const isHackathon = lowerInput.includes("hackathon")
    const isAISummit = lowerInput.includes("ai summit") || lowerInput.includes("artificial intelligence") || lowerInput.includes("ai event")
    const isCyber = lowerInput.includes("cyber") || lowerInput.includes("security") || lowerInput.includes("hacking")

    // Detect Intent/Topic
    const isTime = ["when", "time", "date", "schedule", "start", "long", "duration"].some(w => lowerInput.includes(w))
    const isLocation = ["where", "location", "place", "venue", "hall", "room"].some(w => lowerInput.includes(w))
    const isFee = ["fee", "price", "cost", "amount", "pay", "charges"].some(w => lowerInput.includes(w))
    const isRegistration = ["register", "join", "signup", "how to", "participation"].some(w => lowerInput.includes(w))
    const isTeam = ["team", "group", "individual", "member"].some(w => lowerInput.includes(w))
    const isTheme = ["theme", "topic", "about", "what is", "info", "describe", "cover", "learn"].some(w => lowerInput.includes(w))
    const isPrizes = ["prize", "reward", "win", "certificate"].some(w => lowerInput.includes(w))
    const isRequirements = ["laptop", "requirement", "bring", "need", "beginner"].some(w => lowerInput.includes(w))

    // Logic Routing
    if (isHackathon) {
      if (isTime) return "Hackathon 2025 is on December 15, 2025. It starts in the morning and runs for 24 hours."
      if (isLocation) return "It will be held in Hall A, IIIT Hyderabad."
      if (isFee) return "The registration fee is ₹499."
      if (isRegistration) return "You can register directly on the event website under the Events section."
      if (isTeam) return "Yes, you can participate individually or as a team."
      if (isPrizes) return "Winners will receive certificates and exciting rewards."
      if (isTheme || lowerInput.includes("what")) return "Hackathon 2025 is a 24-hour coding challenge to build innovative solutions."
      return "Hackathon 2025 is a 24-hour coding challenge. Ask about date, venue, fee, or prizes."
    }

    if (isAISummit) {
      if (isTime) return "The AI Summit is on December 16, 2025. Sessions run all day."
      if (isLocation) return "It will be held in the Auditorium, IIIT Hyderabad."
      if (isFee) return "The fee is ₹299."
      if (isRegistration) return "Register on the event website."
      if (isPrizes) return "Participants receive a certificate of attendance."
      if (isTheme || lowerInput.includes("what")) return "It's a full-day event exploring AI trends, ethics, and ML applications."
      return "AI Summit is on Dec 16. Ask about topics, fee, or venue."
    }

    if (isCyber) {
      if (isTime) return "The Cyber Security Workshop is on December 16, 2025 (Half-day)."
      if (isLocation) return "It will be held in Lab 3, IIIT Hyderabad."
      if (isFee) return "The fee is ₹199."
      if (isRegistration) return "Register via the events page."
      if (isPrizes) return "You'll get a certificate of completion."
      if (isRequirements) return "Yes, please bring your laptop. It is beginner-friendly."
      if (isTheme || lowerInput.includes("what")) return "It's a hands-on workshop on ethical hacking and digital security."
      return "Cyber Security Workshop is on Dec 16. Ask about requirements, fee, or topics."
    }

    // Fallback if no specific event mentioned but intent is clear
    if (isTime) return "Hackathon is on Dec 15. AI Summit and Cyber Workshop are on Dec 16."
    if (isFee) return "Hackathon: ₹499, AI Summit: ₹299, Cyber Workshop: ₹199."
    if (isLocation) return "Events are at IIIT Hyderabad (Hall A, Auditorium, Lab 3)."
    
    return "We will reply soon."
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#efeae2] relative">
      {/* WhatsApp Header */}
      <div className="bg-[#008069] text-white px-2 py-2 flex items-center gap-2 shadow-sm z-10">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 -ml-1 w-8 h-8 rounded-full" onClick={() => navigate("/")}>
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <Avatar className="h-9 w-9 border border-white/10 cursor-pointer">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>Bot</AvatarFallback>
          </Avatar>
        </div>
        
        <div className="flex-1 ml-1 cursor-pointer">
          <h3 className="font-medium text-lg leading-tight truncate">Event Support Bot</h3>
          <p className="text-xs text-white/80 truncate">online</p>
        </div>
        
        <div className="flex items-center">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 w-10 h-10 rounded-full">
            <Video className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 w-10 h-10 rounded-full">
            <Phone className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 w-10 h-10 rounded-full">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat bg-opacity-30">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-2 px-3 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] relative text-[14.2px] ${
                msg.sender === "user"
                  ? "bg-[#E7FFDB] rounded-tr-none"
                  : "bg-white rounded-tl-none"
              }`}
            >
              {msg.isImage ? (
                <div className="mb-1">
                  <img src={msg.imageUrl} alt="QR Code" className="rounded-md w-40 h-40 object-contain bg-white" />
                </div>
              ) : (
                <p className="text-gray-900 leading-snug">{msg.text}</p>
              )}
              <div className="flex justify-end items-center gap-1 mt-1 -mb-1">
                <span className="text-[11px] text-gray-500">
                  {msg.time}
                </span>
                {msg.sender === "user" && (
                  <CheckCheck className="h-3 w-3 text-[#53bdeb]" />
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="bg-[#f0f2f5] p-2 flex items-center gap-2 min-h-[62px]">
        <Button variant="ghost" size="icon" className="text-gray-500 hover:bg-transparent w-10 h-10 rounded-full">
          <Smile className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" className="text-gray-500 hover:bg-transparent w-10 h-10 rounded-full">
          <Paperclip className="h-5 w-5" />
        </Button>
        <form onSubmit={handleSendMessage} className="flex-1 flex items-center gap-2">
          <Input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message" 
            className="bg-white border-none focus-visible:ring-0 shadow-sm text-black rounded-lg h-10 px-4 text-[15px]"
          />
          {inputValue.trim() ? (
            <Button 
              type="submit" 
              size="icon" 
              className="bg-[#008069] hover:bg-[#008069]/90 text-white transition-colors w-10 h-10 rounded-full shadow-sm"
            >
              <Send className="h-5 w-5" />
            </Button>
          ) : (
            <Button 
              type="button" 
              size="icon" 
              className="bg-transparent hover:bg-transparent text-gray-500 w-10 h-10 rounded-full"
            >
              <Mic className="h-6 w-6" />
            </Button>
          )}
        </form>
      </div>
    </div>
  )
}

export default ChatInterface
