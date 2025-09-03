"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock, Heart } from "lucide-react"

export default function LoveCounter() {
  const [timeData, setTimeData] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  // Fecha de inicio de la relación (placeholder - ajustar según sea necesario)
  const startDate = new Date("2023-02-28T00:00:00")

  useEffect(() => {
    const updateCounter = () => {
      const now = new Date()
      const difference = now.getTime() - startDate.getTime()

      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeData({ days, hours, minutes, seconds })
    }

    updateCounter()
    const interval = setInterval(updateCounter, 1000)

    return () => clearInterval(interval)
  }, [])

  const CounterCard = ({
    icon: Icon,
    value,
    label,
  }: {
    icon: any
    value: number
    label: string
  }) => (
    <div className="bg-card rounded-lg p-6 shadow-lg border border-border text-center hover:shadow-xl transition-shadow duration-300">
      <Icon className="mx-auto text-accent mb-3" size={32} />
      <div className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-2">{value.toLocaleString()}</div>
      <div className="font-dm-sans text-muted-foreground text-sm uppercase tracking-wide">{label}</div>
    </div>
  )

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Heart className="mx-auto text-primary mb-4 animate-pulse" size={48} />
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Nuestro Tiempo Juntos</h2>
          <p className="font-dm-sans text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cada segundo contigo es un regalo, cada día una nueva aventura de amor
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <CounterCard icon={Calendar} value={timeData.days} label="Días" />
          <CounterCard icon={Clock} value={timeData.hours} label="Horas" />
          <CounterCard icon={Clock} value={timeData.minutes} label="Minutos" />
          <CounterCard icon={Heart} value={timeData.seconds} label="Segundos" />
        </div>

        <div className="text-center mt-12">
          <p className="font-playfair text-xl text-foreground italic">
            "Y seguiremos contando juntos hasta el infinito..."
          </p>
        </div>
      </div>
    </section>
  )
}
