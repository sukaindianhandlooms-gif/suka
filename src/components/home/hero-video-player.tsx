"use client"

import { useState, useRef, useEffect } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "motion/react"
import { Play, Pause, Volume2, VolumeX, X, Maximize } from "lucide-react"

interface HeroVideoPlayerProps {
  videoSrc: string
  containerClassName?: string
  videoClassName?: string
  thumbnailAutoPlay?: boolean
}

export function HeroVideoPlayer({ 
  videoSrc, 
  containerClassName, 
  videoClassName,
  thumbnailAutoPlay = true 
}: HeroVideoPlayerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [mounted, setMounted] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // We use a small timeout to avoid calling setState synchronously in an effect,
    // which satisfies the strict React compiler rule while safely handling hydration.
    const timer = setTimeout(() => setMounted(true), 0)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false)
        setIsPlaying(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  // Prevent default context menu
  const handleContextMenu = (e: React.MouseEvent) => e.preventDefault()

  // Toggle Play/Pause
  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent closing
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Toggle Mute
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent closing
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  // Handle Time Update
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime
      const total = videoRef.current.duration
      setProgress((current / total) * 100)
    }
  }

  // Seek video
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    if (videoRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - bounds.left
      const percentage = x / bounds.width
      videoRef.current.currentTime = percentage * videoRef.current.duration
      setProgress(percentage * 100)
    }
  }

  // Close player
  const closePlayer = () => {
    setIsOpen(false)
    setIsPlaying(false) // Optionally pause when closing
  }

  // Open player
  const openPlayer = () => {
    setIsOpen(true)
    setIsPlaying(true)
  }

  return (
    <>
      {/* Background/Thumbnail Video Container */}
      <div 
        onClick={openPlayer}
        onContextMenu={handleContextMenu}
        className={containerClassName || "group relative mx-auto flex aspect-video cursor-pointer items-center justify-center overflow-hidden rounded-3xl border border-border/50 bg-black z-10"}
      >
        <video
          src={videoSrc}
          autoPlay={thumbnailAutoPlay}
          loop
          muted
          playsInline
          className={videoClassName || "h-full w-full object-cover opacity-80 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 pointer-events-none"}
        />
        {/* Play Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="flex size-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="size-8 text-white ml-1" fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Fullscreen Video Player */}
      {mounted && createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
            >
              {/* Main Video */}
              <video
                ref={videoRef}
                src={videoSrc}
                autoPlay
                playsInline
                onTimeUpdate={handleTimeUpdate}
                onContextMenu={handleContextMenu}
                onEnded={() => setIsPlaying(false)}
                className="h-full w-full object-contain pointer-events-none"
              />

              {/* Custom Controls Overlay */}
              <div 
                className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-black/40 via-transparent to-black/60"
                onClick={togglePlay} // Clicking anywhere toggles play/pause
                onContextMenu={handleContextMenu}
              >
                {/* Top Bar */}
                <div className="flex w-full justify-end">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      closePlayer()
                    }}
                    className="rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    <X className="size-6" />
                  </button>
                </div>

                {/* Bottom Controls */}
                <div className="flex w-full flex-col gap-4 pb-8 max-w-5xl mx-auto">
                  {/* Progress Bar */}
                  <div 
                    className="h-1.5 w-full cursor-pointer rounded-full bg-white/20 overflow-hidden"
                    onClick={handleSeek}
                  >
                    <div 
                      className="h-full bg-white transition-all duration-100 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={togglePlay}
                        className="text-white hover:text-white/80 transition-colors"
                      >
                        {isPlaying ? <Pause className="size-8" fill="currentColor" /> : <Play className="size-8" fill="currentColor" />}
                      </button>
                      <button
                        onClick={toggleMute}
                        className="text-white hover:text-white/80 transition-colors"
                      >
                        {isMuted ? <VolumeX className="size-6" /> : <Volume2 className="size-6" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
