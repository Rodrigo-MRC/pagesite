"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Pen } from "lucide-react"

export default function OpenLetter() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <Pen className="mx-auto text-accent mb-4" size={32} />
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Una Descripcion De Lo Que Siento Por Ti Corazon Ilofiuuuuuu</h2>
            <p className="font-dm-sans text-lg text-muted-foreground">Palabras que salen directamente de mi corazón</p>
          </div>

          <div className="bg-background rounded-lg p-8 md:p-12 shadow-lg border border-border relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 text-accent/20">
              <Heart size={24} />
            </div>
            <div className="absolute bottom-4 left-4 text-accent/20">
              <Heart size={20} />
            </div>

            <div className="relative z-10">
              <div className="font-dm-sans text-lg leading-relaxed text-foreground space-y-6 text-pretty">
                <p>
                  <span className="font-playfair text-2xl text-primary">M</span>i querida Yasmin jsjsjs ,
                </p>

                <p>
                  Hay momentos en la vida en los que las palabras se quedan cortas para expresar lo que el corazón
                  siente. Este es uno de esos momentos. Desde que llegaste a mi vida, cada día se ha convertido en una
                  nueva página de una historia que nunca pensé que podría escribir.
                </p>

                <p>
                  Tu sonrisa tiene el poder de iluminar mis días más oscuros, y tu risa es la melodía más hermosa que
                  mis oídos han tenido el privilegio de escuchar. En tus ojos encuentro la paz que tanto busqué, y en
                  tus brazos, el hogar que siempre soñé tener.
                </p>

                <p>
                  Contigo he aprendido que el amor verdadero no es solo una emoción, sino una decisión diaria de elegir
                  a la persona que amas, de construir juntos, de crecer juntos, de soñar juntos. Cada desafío que hemos
                  enfrentado nos ha hecho más fuertes, y cada alegría compartida ha multiplicado nuestra felicidad.
                </p>

                <p>
                  Yasmin, eres mi compañera de aventuras, mi confidente, mi mejor amiga y el amor de mi vida. Gracias
                  por elegirme cada día, por creer en nosotros y por llenar mi mundo de colores que no sabía que
                  existían.
                </p>

                <div className="text-right mt-8 pt-6 border-t border-border">
                  <p className="font-playfair text-xl text-primary italic">Con todo mi amor,</p>
                  <p className="font-playfair text-lg text-muted-foreground mt-2">Mauricio La Persona Que Mas Te Ama ❤️</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
