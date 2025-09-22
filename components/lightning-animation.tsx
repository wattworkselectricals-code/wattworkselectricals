"use client"

import { useEffect, useState } from "react"

export default function LightningAnimation() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(true)
      setTimeout(() => setIsVisible(false), 200)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className={`absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-primary to-transparent transform -skew-x-12 transition-opacity duration-200 ${
          isVisible ? "opacity-60" : "opacity-0"
        }`}
      />
      <div
        className={`absolute top-0 right-1/3 w-0.5 h-full bg-gradient-to-b from-transparent via-secondary to-transparent transform skew-x-12 transition-opacity duration-200 delay-75 ${
          isVisible ? "opacity-40" : "opacity-0"
        }`}
      />
    </div>
  )
}
