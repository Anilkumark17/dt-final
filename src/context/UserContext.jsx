import React, { createContext, useContext, useState, useEffect } from "react"

const UserContext = createContext()

export const useUser = () => useContext(UserContext)

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("event-user")
    return saved ? JSON.parse(saved) : null
  })

  const [team, setTeam] = useState(() => {
    const saved = localStorage.getItem("event-team")
    return saved ? JSON.parse(saved) : []
  })

  const [selectedEvent, setSelectedEvent] = useState(() => {
    const saved = localStorage.getItem("event-selected")
    return saved ? JSON.parse(saved) : null
  })

  const [paymentStatus, setPaymentStatus] = useState(() => {
    const saved = localStorage.getItem("event-payment")
    return saved ? JSON.parse(saved) : "pending"
  })

  useEffect(() => {
    localStorage.setItem("event-user", JSON.stringify(user))
  }, [user])

  useEffect(() => {
    localStorage.setItem("event-team", JSON.stringify(team))
  }, [team])

  useEffect(() => {
    localStorage.setItem("event-selected", JSON.stringify(selectedEvent))
  }, [selectedEvent])

  useEffect(() => {
    localStorage.setItem("event-payment", JSON.stringify(paymentStatus))
  }, [paymentStatus])

  const logout = () => {
    setUser(null)
    setTeam([])
    setSelectedEvent(null)
    setPaymentStatus("pending")
    localStorage.clear()
  }

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        team,
        setTeam,
        selectedEvent,
        setSelectedEvent,
        paymentStatus,
        setPaymentStatus,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}
