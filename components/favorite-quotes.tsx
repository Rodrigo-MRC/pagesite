"use client"

import { useEffect, useRef, useState } from "react"
import { Quote } from "lucide-react"

const quotes = [
  {
    text: "El amor no se mira, se siente, y aún más cuando ella está junto a ti.",
    author: "Gabriel García Márquez",
  },
  {
    text: "Amar no es mirarse el uno al otro, sino mirar juntos en la misma dirección.",
    author: "Antoine de Saint-Exupéry",
  },
  {
    text: "En el amor verdadero es el alma la que envuelve al cuerpo.",
    author: "Friedrich Nietzsche",
  },
  {
    text: "El amor es la única fuerza capaz de transformar a un enemigo en amigo.",
    author: "Martin Luther King Jr.",
  },
  {
    text: "Donde hay amor, hay vida; donde hay vida, hay esperanza.",
    author: "Mahatma Gandhi",
  },
  {
    text: "El amor es la poesía de los sentidos, y el corazón su mejor poeta.",
    author: "Honoré de Balzac",
  },
]

export default function FavoriteQuotes() {
  const [visibleQuotes, setVisibleQuotes] = useState<number[]>([])
  const quoteRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleQuotes((prev) => [...prev, index])
          }
        })
      },
      { threshold: 0.3 },
    )

    quoteRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Palabras que Inspiran</h2>
          <p className="font-dm-sans text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Frases sobre el amor que resuenan en nuestros corazones
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quotes.map((quote, index) => {
            const isVisible = visibleQuotes.includes(index)

            return (
              <div
                key={index}
                ref={(el) => (quoteRefs.current[index] = el)}
                data-index={index}
                className={`transition-all duration-800 delay-${index * 100} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="bg-card rounded-lg p-6 shadow-lg border border-border hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                  <Quote className="text-accent mb-4" size={32} />

                  <blockquote className="font-dm-sans text-foreground text-lg leading-relaxed flex-grow text-pretty">
                    "{quote.text}"
                  </blockquote>

                  <footer className="mt-4 pt-4 border-t border-border">
                    <cite className="font-playfair text-muted-foreground italic">— {quote.author}</cite>
                  </footer>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
