"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Star, Coffee, Syringe as Ring, Home } from "lucide-react"

const milestones = [
  {
    icon: MapPin,
    date: "07 de Febrero, 2023",
    title: "Nuestra primera cita como casi algo",
    description:
      "Recuerdo ese dia donde fuimos a comer al mega mail y despues te acompañe a casa y fuimos a grabarnos y tomarnos fotos a una plazuela que no conocia fue algo magnifico",
  },
  {
    icon: MapPin,
    date: "16 de Febrero, 2023",
    title: "Nuestra primer aventura en miraflores",
    description:
      "Ese dia me daba verguenza invitarte a los balnearios pero al final me arme de valor y te lo dije fuimos a miraflores, desde ese dia supe que queria estar contigo siempre.",
  },
  {
    icon: Star,
    date: "15 de Marzo, 2023",
    title: "Nuestra primer escapadita",
    description: "Ese dia finjimos que iriamos a una fiesta y nos encontramos en nuestro nidito de amor fue maravilloso y lleno de amor",
  },
  {
    icon: Ring,
    date: "31 de Octubre, 2023",
    title: "Nuestro primer Halloween juntos",
    description: "El día que nos disfrazamos de jokers y salimos a divertirnos, creando recuerdos que atesoraré por siempre.",
  },
  {
    icon: Home,
    date: "Nuestro Presente",
    title: "Construyendo nuestro futuro",
    description: "Cada día escribimos una nueva página de nuestra historia de amor.",
  },
]

export default function OurStory() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleItems((prev) => [...prev, index])
          }
        })
      },
      { threshold: 0.3 },
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Un Pedacito De Nuestra Historia</h2>
          <p className="font-dm-sans text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cada momento contigo ha sido un regalo, cada recuerdo una joya que atesoro en mi corazón
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5" />

          {milestones.map((milestone, index) => {
            const Icon = milestone.icon
            const isVisible = visibleItems.includes(index)
            const isEven = index % 2 === 0

            return (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                data-index={index}
                className={`relative flex items-center mb-12 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background transform md:-translate-x-1/2 z-10">
                  <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75" />
                </div>

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? "md:pr-8" : "md:pl-8"} transition-all duration-800 ${
                    isVisible ? "opacity-100 translate-x-0" : `opacity-0 ${isEven ? "translate-x-8" : "-translate-x-8"}`
                  }`}
                >
                  <div className="bg-background rounded-lg p-6 shadow-lg border border-border hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center mb-3">
                      <Icon className="text-accent mr-3" size={24} />
                      <span className="font-dm-sans text-sm text-muted-foreground">{milestone.date}</span>
                    </div>
                    <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                    <p className="font-dm-sans text-muted-foreground text-pretty">{milestone.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
