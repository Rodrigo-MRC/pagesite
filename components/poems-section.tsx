"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play, Pause, X, Sparkles } from "lucide-react"

const poems = [
  {
    title: "Tu Sonrisa",
    content: `En el jardín de tu rostro florece,
la más hermosa de las primaveras,
tu sonrisa que al alba aparece
y mi corazón siempre espera.

Yasmin, luz de mis mañanas,
en tus labios vive la alegría,
como pétalos de rosas tempranas
que despiertan con cada día.`,
  },
  {
    title: "Susurros del Alma",
    content: `En el silencio de la noche estrellada,
mi alma te busca, Yasmin querida,
como la luna busca su morada
en el cielo de nuestra vida.

Tus ojos son faros en la oscuridad,
guían mi barco hacia tu puerto,
donde encuentro la felicidad
y el amor más cierto.`,
  },
  {
    title: "Danza de Corazones",
    content: `Bailamos al compás del universo,
tú y yo en perfecta armonía,
escribiendo juntos nuestro verso
en esta dulce sinfonía.

Yasmin, mi compañera de baile,
en tus brazos encuentro mi hogar,
donde cada paso es un detalle
de nuestro eterno caminar.`,
  },
  {
    title: "Jardín de Sueños",
    content: `En el jardín de nuestros sueños,
plantamos semillas de esperanza,
regadas con besos pequeños
y cuidadas con nuestra confianza.

Yasmin, jardinera de mi alma,
contigo florecen las ilusiones,
en tu amor encuentro la calma
y las más bellas emociones.`,
  },
  {
    title: "Melodía Eterna",
    content: `Tu voz es música en mis oídos,
una melodía que no cesa,
sanando todos mis latidos
con su dulzura que me besa.

Yasmin, cantora de mi vida,
en tu canto vivo y respiro,
eres mi canción preferida,
mi eterno y dulce suspiro.`,
  },
  {
    title: "Refugio de Amor",
    content: `En la tormenta de la vida,
tú eres mi puerto seguro,
donde mi alma encuentra guarida
y mi corazón se hace puro.

Yasmin, mi refugio amado,
contigo no temo al mañana,
pues en tu amor he encontrado
la paz más dulce y humana.`,
  },
  {
    title: "Estrella Guía",
    content: `Entre millones de estrellas,
tú brillas con luz especial,
guiando mis pasos hacia ellas,
hacia nuestro amor celestial.

Yasmin, estrella de mi cielo,
iluminas mi camino oscuro,
eres mi más dulce desvelo
y mi futuro más seguro.`,
  },
  {
    title: "Primavera Eterna",
    content: `Contigo llegó la primavera
a mi corazón de invierno,
floreciendo donde antes era
solo frío y desaliento.

Yasmin, mi eterna estación,
en ti renace cada día
la más pura de las pasiones
y la más dulce poesía.`,
  },
  {
    title: "Océano de Ternura",
    content: `En el océano de tu ternura,
navego sin temor al naufragio,
pues sé que en tu amor perdura
la calma tras cada oleaje.

Yasmin, mi mar infinito,
en tus aguas me sumerjo,
encontrando en lo más bonito
el reflejo de lo que merezco.`,
  },
  {
    title: "Promesa de Eternidad",
    content: `Bajo el manto de las estrellas,
te prometo mi amor eterno,
que brillará entre todas ellas
como fuego que arde tierno.

Yasmin, mi promesa sagrada,
contigo quiero envejecer,
escribiendo nuestra balada
hasta el último amanecer.`,
  },
]

export default function PoemsSection() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentPoem, setCurrentPoem] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPetals, setShowPetals] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && isOpen) {
      interval = setInterval(() => {
        setCurrentPoem((prev) => (prev + 1) % poems.length)
      }, 7000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, isOpen])

  const openPoems = () => {
    setIsOpen(true)
    setIsPlaying(true)
    setShowPetals(true)
    setTimeout(() => setShowPetals(false), 3000)
  }

  const closePoems = () => {
    setIsOpen(false)
    setIsPlaying(false)
    setCurrentPoem(0)
  }

  const nextPoem = () => {
    setCurrentPoem((prev) => (prev + 1) % poems.length)
  }

  const prevPoem = () => {
    setCurrentPoem((prev) => (prev - 1 + poems.length) % poems.length)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <section id="poems-section" className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Versos para mi Corazoncito</h2>
          <p className="font-dm-sans text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
            Palabras que nacen del alma, dedicadas especialmente para ti, Yasmin
          </p>

          <Button
            onClick={openPoems}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-dm-sans text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Sparkles className="mr-2" size={20} />
            Leer Poemas
          </Button>
        </div>

        {/* Poems Modal */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            {/* Floating petals */}
            {showPetals && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute animate-float opacity-60"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${3 + Math.random() * 2}s`,
                    }}
                  >
                    🌸
                  </div>
                ))}
              </div>
            )}

            <div className="relative bg-background rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="icon" onClick={prevPoem} className="hover:bg-muted">
                    <ChevronLeft size={20} />
                  </Button>

                  <Button variant="ghost" size="icon" onClick={togglePlayPause} className="hover:bg-muted">
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </Button>

                  <Button variant="ghost" size="icon" onClick={nextPoem} className="hover:bg-muted">
                    <ChevronRight size={20} />
                  </Button>
                </div>

                <div className="text-sm text-muted-foreground font-dm-sans">
                  {currentPoem + 1} de {poems.length}
                </div>

                <Button variant="ghost" size="icon" onClick={closePoems} className="hover:bg-muted">
                  <X size={20} />
                </Button>
              </div>

              {/* Poem Content */}
              <div className="p-8 text-center">
                <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-6">
                  {poems[currentPoem].title}
                </h3>

                <div className="bg-muted/30 rounded-lg p-6 border border-border">
                  <pre className="font-dm-sans text-base md:text-lg text-foreground whitespace-pre-line leading-relaxed text-pretty">
                    {poems[currentPoem].content}
                  </pre>
                </div>

                <div className="mt-6 text-sm text-muted-foreground font-dm-sans italic">Con amor, para mi amorcito Yasmin ❤️</div>
              </div>

              {/* Progress indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((currentPoem + 1) / poems.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
