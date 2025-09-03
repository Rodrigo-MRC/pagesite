"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react"

const playlist = [
  {
    title: "Te Regalo",
    artist: "Carla Morrison",
    duration: "4:03",
    src: "Carla Morrison - Te regalo (letra)(MP3_160K).mp3", 
  },
  {
    title: "Quédate",
    artist: "Nano Morris",
    duration: "3:07",
    src: "Nano Morris - Quédate (letra)(MP3_160K).mp3",
  },
  {
    title: "Es Por Ti",
    artist: "Juanes",
    duration: "4:02",
    src: "Juanes - Es Por Ti(MP3_160K).mp3",
  },
  {
    title: "Tú y Tú",
    artist: "Los Ángeles Azules, Santa Fe Klan, Cazzu",
    duration: "3:39",
    src: "Los Ángeles Azules_ Santa Fe Klan_ Cazzu - Tú y Tú (Video Oficial)(MP3_160K).mp3",
  },
]

export default function MusicSection() {
  const [currentSong, setCurrentSong] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)
    const handleEnded = () => {
      if (currentSong < playlist.length - 1) {
        setCurrentSong(currentSong + 1)
      } else {
        setIsPlaying(false)
      }
    }

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [currentSong])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const previousSong = () => {
    if (currentSong > 0) {
      setCurrentSong(currentSong - 1)
      setIsPlaying(false)
    }
  }

  const nextSong = () => {
    if (currentSong < playlist.length - 1) {
      setCurrentSong(currentSong + 1)
      setIsPlaying(false)
    }
  }

  const selectSong = (index: number) => {
    setCurrentSong(index)
    setIsPlaying(false)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !duration) return

    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const newTime = (clickX / rect.width) * duration
    audio.currentTime = newTime
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Nuestras Canciones Mi Vidita</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Las melodías que acompañan nuestro amor, cada canción cuenta una parte de nuestra historia
          </p>
        </div>

        <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-xl">
          <CardContent className="p-8">
            {/* Reproductor Principal */}
            <div className="text-center mb-8">
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">{playlist[currentSong].title}</h3>
              <p className="text-muted-foreground mb-6">{playlist[currentSong].artist}</p>

              {/* Controles de Reproducción */}
              <div className="flex items-center justify-center gap-4 mb-6">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={previousSong}
                  disabled={currentSong === 0}
                  className="h-12 w-12 bg-transparent"
                >
                  <SkipBack className="h-5 w-5" />
                </Button>

                <Button onClick={togglePlay} size="icon" className="h-16 w-16 bg-primary hover:bg-primary/90">
                  {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextSong}
                  disabled={currentSong === playlist.length - 1}
                  className="h-12 w-12 bg-transparent"
                >
                  <SkipForward className="h-5 w-5" />
                </Button>
              </div>

              {/* Barra de Progreso */}
              <div className="space-y-2">
                <div
                  className="w-full h-2 bg-muted rounded-full cursor-pointer overflow-hidden"
                  onClick={handleProgressClick}
                >
                  <div
                    className="h-full bg-primary transition-all duration-300 rounded-full"
                    style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
                  />
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>

            {/* Lista de Reproducción */}
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Volume2 className="h-5 w-5" />
                Lista de Reproducción
              </h4>
              {playlist.map((song, index) => (
                <div
                  key={index}
                  onClick={() => selectSong(index)}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    index === currentSong ? "bg-primary/10 border border-primary/20" : "bg-muted/30 hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          index === currentSong && isPlaying ? "bg-primary animate-pulse" : "bg-muted-foreground/50"
                        }`}
                      />
                      <div>
                        <p className="font-medium text-foreground">{song.title}</p>
                        <p className="text-sm text-muted-foreground">{song.artist}</p>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">{song.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Audio Element */}
        <audio ref={audioRef} src={playlist[currentSong].src} preload="metadata" />
      </div>
    </section>
  )
}
