"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import { useUiStore } from "@/lib/ui-store"
import { HeroVideoPlayer } from "./hero-video-player"

export function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const { isHeroScrolled, setHeroScrolled } = useUiStore()

  // Simple state toggle when scrolling past 100px
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50 && !isHeroScrolled) {
      setHeroScrolled(true)
    } else if (latest <= 50 && isHeroScrolled) {
      setHeroScrolled(false)
    }
  })

  // Ensure correct state on load
  useEffect(() => {
    if (window.scrollY <= 50) {
      setHeroScrolled(false)
    } else {
      setHeroScrolled(true)
    }
  }, [setHeroScrolled])

  return (
    <div ref={containerRef} className="w-full relative">
      
      {/* The Starting Point */}
      <div className="flex h-[40vh] w-full items-end justify-center pb-12 pt-24">
        {!isHeroScrolled && (
          <motion.h1
            layoutId="brand-logo"
            className="font-heading text-8xl font-bold tracking-widest text-primary drop-shadow-sm md:text-[10rem] origin-center z-20 pointer-events-none"
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
          >
            SUKA
          </motion.h1>
        )}
      </div>

      {/* Video Placeholder */}
      <section className="relative container mx-auto pb-24 z-10">
        <HeroVideoPlayer videoSrc="https://www.w3schools.com/html/mov_bbb.mp4" />
      </section>
    </div>
  )
}
