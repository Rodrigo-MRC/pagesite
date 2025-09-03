"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const images = [
  {
    src: "WhatsApp Image 2025-09-03 at 03.09.50.jpeg",
    alt: "Nuestro primer paseo juntos",
    caption: "El día que caminamos sin rumbo y encontramos nuestro destino",
  },
  {
    src: "WhatsApp Image 2025-09-03 at 03.09.59.jpeg",
    alt: "Primera cita en la cafetería",
    caption: "Donde todo comenzó con una sonrisa ",
  },
  {
    src: "WhatsApp Image 2025-09-03 at 03.10.08.jpeg",
    alt: "Atardecer romántico",
    caption: "Cuando el cielo se pintó de los colores de nuestro amor",
  },
  {
    src: "WhatsApp Image 2025-09-03 at 03.10.15.jpeg",
    alt: "Celebrando nuestro aniversario",
    caption: "Cada año juntos es un nuevo capítulo de felicidad",
  },
  {
    src: "WhatsApp Image 2025-09-03 at 03.10.35.jpeg",
    alt: "Bailando bajo las estrellas",
    caption: "En tus brazos encontré mi hogar",
  },
  {
    src: "WhatsApp Image 2025-09-03 at 03.10.53.jpeg",
    alt: "Picnic en el campo",
    caption: "Los momentos simples son los más hermosos contigo",
  },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const openLightbox = (index: number) => {
    setSelectedImage(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1)
    }
  }

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-dm-sans text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">Nuestros Citas Hermoshas </h2>
            Nuestros Momentos Llenos De Amorshhh!!!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              onClick={() => openLightbox(index)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-dm-sans text-sm text-pretty">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              onClick={closeLightbox}
            >
              <X size={24} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
              onClick={prevImage}
            >
              <ChevronLeft size={24} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
              onClick={nextImage}
            >
              <ChevronRight size={24} />
            </Button>

            <div className="max-w-4xl max-h-full">
              <img
                src={images[selectedImage].src || "/placeholder.svg"}
                alt={images[selectedImage].alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <p className="text-white text-center mt-4 font-dm-sans text-pretty">{images[selectedImage].caption}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
