"use client"

import { Heart, Github, Twitter, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <Heart className="mx-auto text-primary mb-4 animate-pulse" size={32} />
          <h3 className="font-playfair text-2xl md:text-3xl font-bold mb-4">Para Yasmin, con todo mi amor infinito</h3>
          <p className="font-dm-sans text-muted-foreground max-w-2xl mx-auto text-pretty">
            Este sitio web es un pequeño tributo a nuestro gran amor. Cada línea de código fue escrita pensando en ti.
          </p>
        </div>

        <div className="flex justify-center space-x-4 mb-8">
          <Button variant="ghost" size="icon" className="text-background hover:text-primary">
            <Github size={20} />
          </Button>
          <Button variant="ghost" size="icon" className="text-background hover:text-primary">
            <Twitter size={20} />
          </Button>
          <Button variant="ghost" size="icon" className="text-background hover:text-primary">
            <Instagram size={20} />
          </Button>
        </div>

        <div className="border-t border-muted-foreground/20 pt-8">
          <p className="font-dm-sans text-sm text-muted-foreground">
            Hecho con ❤️ para la persona más especial del mundo tu mi amor mi Charmin jsjsjs❤️
          </p>
          <p className="font-dm-sans text-xs text-muted-foreground/60 mt-2"> 2025 - Nuestro amor eterno</p>
        </div>
      </div>
    </footer>
  )
}
