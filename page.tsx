"use client"

import { useState, useEffect } from "react"
import { FloatingHearts } from "@/components/floating-hearts"
import { LoveLetter } from "@/components/love-letter"
import { LoveCounter } from "@/components/love-counter"
import { ReasonsILoveYou } from "@/components/reasons-i-love-you"
import { LoginScreen } from "@/components/login-screen"

export default function LovePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const auth = sessionStorage.getItem("authenticated")
    setIsAuthenticated(auth === "true")
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 to-pink-100 flex items-center justify-center">
        <div className="animate-pulse text-primary text-2xl">...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginScreen onSuccess={() => setIsAuthenticated(true)} />
  }

  return (
    <main className="min-h-screen bg-background relative overflow-hidden" dir="rtl">
      <FloatingHearts />
      
      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-8">
            <svg
              className="w-20 h-20 md:w-28 md:h-28 text-primary animate-pulse"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-tight">
            <span className="text-primary">بموتفأمك يهاجر😂💋</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            إلى هاجور روحقلبي و نن عيني😋
          </p>
          <div className="flex items-center justify-center gap-3 pt-8">
            <div className="w-16 h-px bg-border"></div>
            <svg
              className="w-6 h-6 text-primary"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <div className="w-16 h-px bg-border"></div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Love Counter Section */}
      <div className="relative z-10">
        <LoveCounter />
      </div>

      {/* Love Letter Section */}
      <div className="relative z-10">
        <LoveLetter />
      </div>

      {/* Reasons I Love You Section */}
      <div className="relative z-10">
        <ReasonsILoveYou />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center">
        <div className="flex justify-center gap-2 mb-4">
          {[...Array(3)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-primary"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ))}
        </div>
        <p className="text-muted-foreground text-sm">
          صنع بكل الحب
        </p>
      </footer>
    </main>
  )
}
