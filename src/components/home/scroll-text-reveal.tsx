"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, MotionValue, useVelocity, useSpring } from "motion/react"

interface ScrollTextRevealProps {
  text: string
  className?: string
}

function Word({ children, progress, range }: { children: string, progress: MotionValue<number>, range: [number, number] }) {
  // Map the word's specific progress range to its opacity.
  // When scroll hits the start of this word's range, it begins lighting up.
  const opacity = useTransform(progress, range, [0.15, 1])
  
  return (
    <span className="relative mr-2 md:mr-3 mt-2 md:mt-3 inline-block">
      {/* The static ghost word underneath */}
      <span className="absolute opacity-15">{children}</span>
      {/* The animated lit-up word on top */}
      <motion.span style={{ opacity }} className="text-foreground">
        {children}
      </motion.span>
    </span>
  )
}

export function ScrollTextReveal({ text, className = "" }: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Track scroll progress through the entire 150vh section.
  // "start start" means animation starts when the top of the container hits the top of the viewport.
  // "end end" means animation finishes when the bottom of the container hits the bottom of the viewport.
  const { scrollY, scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const scrollVelocity = useVelocity(scrollY)
  
  // By removing useSpring, we bind the skew directly to the instantaneous velocity of the already-smooth Lenis scroll.
  // This matches the math in the article, removing the "held back" feeling.
  const skew = useTransform(scrollVelocity, [-1000, 1000], [-0.4, 0.4])

  const words = text.split(" ")

  return (
    // The container is intentionally taller than the screen (150vh) so there is "scroll distance" to scrub the animation over.
    <section ref={containerRef} className={`relative h-[250vh] z-10 ${className}`}>
      {/* The text block is sticky and spans exactly h-screen, pinning it to the viewport while we scrub */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.p style={{ skewY: skew }} className="flex flex-wrap justify-center text-center font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-snug md:leading-tight">
          {words.map((word, i) => {
            // Calculate the specific progress window for this single word
            const start = i / words.length
            const end = start + (1 / words.length)
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            )
          })}
        </motion.p>
      </div>
    </section>
  )
}
