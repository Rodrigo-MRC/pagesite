"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Heart, Sparkles } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToPoems = () => {
    document.getElementById("poems-section")?.scrollIntoView({
      behavior: "smooth",
    })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 romantic-gradient dark:romantic-gradient-dark" />

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <Heart
            key={i}
            className={`absolute text-primary/20 animate-float`}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 0.5}s`,
              fontSize: `${1 + (i % 3) * 0.5}rem`,
            }}
          />
        ))}
      </div>

      <div
        className={`relative z-10 text-center px-4 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="mb-6">
          <Sparkles className="mx-auto text-accent mb-4 animate-sparkle" size={32} />
          <h1 className="font-playfair text-6xl md:text-8xl font-bold text-foreground mb-4 text-balance">Yasmin</h1>
          <p className="font-dm-sans text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            En cada latido de mi corazón, en cada suspiro del alma, tu nombre resuena como la más dulce melodía
          </p>
        </div>

        <Button
          onClick={scrollToPoems}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-dm-sans text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <Heart className="mr-2" size={20} />
          Poemas para ti
        </Button>
      </div>
    </section>
  )
}
