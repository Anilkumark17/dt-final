import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { useUser } from "@/context/UserContext"
import { CreditCard, Lock, CheckCircle, ShieldCheck } from "lucide-react"

const PaymentPage = () => {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { selectedEvent, setPaymentStatus, user } = useUser()
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = () => {
    setIsProcessing(true)
    
    // Simulate API call
    setTimeout(() => {
      setPaymentStatus("paid")
      setIsProcessing(false)
      
      toast({
        title: "Payment Successful! 🎉",
        description: "Redirecting you to the event assistant...",
      })
      
      setTimeout(() => {
        navigate("/event-chatbot")
      }, 1500)
    }, 2000)
  }

  useEffect(() => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "You must register to access the payment page.",
      })
      navigate("/register")
    }
  }, [user, navigate, toast])

  if (!user) return null

  if (!selectedEvent) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No Event Selected</h2>
          <Button onClick={() => navigate("/events")}>Browse Events</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container max-w-4xl mx-auto py-20 px-4 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Order Summary */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Checkout</h1>
            <p className="text-muted-foreground">Complete your registration securely.</p>
          </div>

          <Card className="border-white/10 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-muted-foreground">Event</span>
                <span className="font-medium">{selectedEvent.title}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">{selectedEvent.date}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-muted-foreground">Participant</span>
                <span className="font-medium">{user?.name}</span>
              </div>
              <div className="flex justify-between items-center py-4 text-lg font-bold">
                <span>Total Amount</span>
                <span className="text-primary">₹{selectedEvent.price}</span>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-3 text-sm text-muted-foreground bg-secondary/30 p-4 rounded-lg border border-white/5">
            <ShieldCheck className="h-5 w-5 text-green-500" />
            <p>Your payment is secured with 256-bit SSL encryption.</p>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <Card className="border-white/10 shadow-2xl shadow-primary/5 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Payment Details
              </CardTitle>
              <CardDescription>This is a simulation. No real money will be deducted.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 border-2 border-dashed border-primary/20 rounded-xl bg-primary/5 text-center space-y-2">
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Amount to Pay</p>
                <p className="text-4xl font-bold text-primary">₹{selectedEvent.price}</p>
              </div>

              <div className="space-y-4">
                <div className="h-12 bg-secondary/50 rounded-lg animate-pulse" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-12 bg-secondary/50 rounded-lg animate-pulse" />
                  <div className="h-12 bg-secondary/50 rounded-lg animate-pulse" />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full h-12 text-lg shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all" 
                onClick={handlePayment}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Lock className="mr-2 h-4 w-4" /> Pay Now
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PaymentPage
