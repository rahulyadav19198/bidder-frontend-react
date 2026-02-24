import { useEffect, useRef } from "react"

const IDLE_LIMIT = 10* 60 * 1000   // 10 minute
const WARNING_TIME = 60 * 1000 // 60 seconds before logout

export default function useSessionManager() {

  const idleTimer = useRef(null)
  const warningTimer = useRef(null)

  useEffect(() => {

    console.log("Session manager mounted")

    const logout = () => {
      console.log("Logging out due to inactivity")
      sessionStorage.clear()
      alert("Session expired. Please login again.")
      window.location.href = "/api/v1/register"
    }

    const showWarning = () => {
      console.log("Showing inactivity warning")
      const stay = window.confirm(
        "You will be logged out in 30 seconds. Stay logged in?"
      )
      if (stay) resetTimers()
    }

    const resetTimers = () => {
      console.log("Activity detected → reset timers")

      clearTimeout(idleTimer.current)
      clearTimeout(warningTimer.current)

      warningTimer.current = setTimeout(showWarning, IDLE_LIMIT - WARNING_TIME)
      idleTimer.current = setTimeout(logout, IDLE_LIMIT)
    }

    const events = ["click", "keydown"] //temporarily remove mousemove

    events.forEach(event => window.addEventListener(event, resetTimers))

    resetTimers()

    return () => {
      console.log("Session manager unmounted")
      clearTimeout(idleTimer.current)
      clearTimeout(warningTimer.current)
      events.forEach(event => window.removeEventListener(event, resetTimers))
    }

  }, [])
}