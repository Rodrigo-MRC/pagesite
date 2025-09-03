"use client"

import { useEffect, useState } from "react"
import { Heart, Star, Sparkles } from "lucide-react"

export default function FloatingElements() {
  const [elements, setElements] = useState<
    Array<{
      id: number
      icon: any
      x: number
      y: number
      delay: number
      duration: number
    }>
  >([])

  useEffect(() => {
    const icons = [Heart, Star, Sparkles]
    const newElements = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      icon: icons[i % icons.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 2,
    }))

    setElements(newElements)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => {
        const Icon = element.icon
        return (
          <Icon
            key={element.id}
            className="absolute text-primary/10 animate-float"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              animationDelay: `${element.delay}s`,
              animationDuration: `${element.duration}s`,
              fontSize: "1.5rem",
            }}
          />
        )
      })}
    </div>
  )
}
