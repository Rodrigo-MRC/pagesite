import Hero from "@/components/hero"
import OurStory from "@/components/our-story"
import Gallery from "@/components/gallery"
import PoemsSection from "@/components/poems-section"
import FavoriteQuotes from "@/components/favorite-quotes"
import LoveCounter from "@/components/love-counter"
import MusicSection from "@/components/music-section"
import OpenLetter from "@/components/open-letter"
import Footer from "@/components/footer"
import ThemeToggle from "@/components/theme-toggle"
import FloatingElements from "@/components/floating-elements"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <FloatingElements />
      <ThemeToggle />
      <Hero />
      <OurStory />
      <Gallery />
      <PoemsSection />
      <FavoriteQuotes />
      <LoveCounter />
      <MusicSection />
      <OpenLetter />
      <Footer />
    </main>
  )
}
