"use client"

import { Zap, Lightbulb, Sun } from "lucide-react"

export default function FloatingElements() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Floating icons with different animation delays */}
      <div className="absolute top-20 left-10 animate-bounce" style={{ animationDelay: "0s", animationDuration: "3s" }}>
        <Zap className="h-6 w-6 text-primary/20" />
      </div>
      <div
        className="absolute top-40 right-20 animate-bounce"
        style={{ animationDelay: "1s", animationDuration: "4s" }}
      >
        <Lightbulb className="h-8 w-8 text-secondary/20" />
      </div>
      <div
        className="absolute bottom-32 left-20 animate-bounce"
        style={{ animationDelay: "2s", animationDuration: "3.5s" }}
      >
        <Sun className="h-7 w-7 text-primary/20" />
      </div>
      <div
        className="absolute bottom-20 right-10 animate-bounce"
        style={{ animationDelay: "0.5s", animationDuration: "3.2s" }}
      >
        <Zap className="h-5 w-5 text-secondary/20" />
      </div>
    </div>
  )
}
