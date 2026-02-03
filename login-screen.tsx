"use client"

import React from "react"

import { useState } from "react"
import { Heart, Lock, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface LoginScreenProps {
  onSuccess: () => void
}

// غير كلمة السر هنا
const SECRET_PASSWORD = "11"

export function LoginScreen({ onSuccess }: LoginScreenProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === SECRET_PASSWORD) {
      sessionStorage.setItem("authenticated", "true")
      onSuccess()
    } else {
      setError(true)
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 500)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-pink-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-rose-200 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 10}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
              opacity: 0.5,
            }}
            fill="currentColor"
            size={Math.random() * 30 + 15}
          />
        ))}
      </div>

      <div
        className={`bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-md w-full relative z-10 border border-rose-200 ${
          isShaking ? "animate-shake" : ""
        }`}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full mb-4 shadow-lg">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-serif text-foreground mb-2">
            ادخلي برجلك اليمين 😂💋
          </h1>
          <p className="text-muted-foreground">
            اكتبي كلمة السر و اقلعي😂💘
                   </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <Input
              type="password"
              placeholder="كلمة السر..."
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError(false)
              }}
              className={`text-center text-lg py-6 bg-background/50 border-2 ${
                error ? "border-red-400" : "border-rose-200"
              } focus:border-rose-400 rounded-xl`}
              dir="ltr"
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 text-center">
                كلمة السر غلط، البسي و اقلعي و جربي تاني😂            </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full py-6 text-lg bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            افتحي المفاجأة
            <Heart className="w-5 h-5 ml-2" fill="currentColor" />
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          بحبك
        </p>
      </div>
    </div>
  )
}
