"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"

export function MissionComplex() {
  const targetRef = useRef<HTMLDivElement>(null)

  const { scrollY, scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  })

  // Calculate velocity for skew effect
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  })
  const skew = useTransform(smoothVelocity, [-1000, 1000], [-2, 2])

  // Horizontal scroll for the journey section: Starts sliding only after title fades
  const x = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "-73%"])
  
  // Title reveal: Stays visible for the first 10% of scroll, then fades out completely by 15%, and stays hidden
  const titleOpacity = useTransform(scrollYProgress, [0, 0.10, 0.15, 1], [1, 1, 0, 0])
  const titleY = useTransform(scrollYProgress, [0, 0.10, 0.15, 1], [0, 0, -100, -100])

  return (
    <section ref={targetRef} className="relative h-[400vh]  text-foreground">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden ">
        
        {/* Intro sequence: Fades out as we scroll to preserve readability */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0"
          style={{ opacity: titleOpacity, y: titleY }}
        >
          <span className="text-sm tracking-[0.4em] uppercase text-secondary font-semibold mb-8">
            The Origin
          </span>
          <h2 className="font-heading text-6xl sm:text-8xl lg:text-[10rem] font-normal leading-[0.85] tracking-tighter text-center text-foreground">
            WARDEN<br/>
            <span className="text-4xl sm:text-6xl lg:text-8xl italic text-muted-foreground font-serif tracking-normal block mt-4 mb-4">of the</span>
            WEAVE
          </h2>
        </motion.div>

        {/* Horizontal Scrolling Gallery */}
        <motion.div style={{ x }} className="relative z-10 flex h-full w-[400vw] items-center gap-16 px-[10vw]">
          
          {/* Item 1: Blank space to allow intro title to show before scrolling */}
          <div className="w-[80vw] shrink-0" />

          {/* Item 2: Image with Text Below */}
          <motion.div style={{ skewX: skew, originY: 0 }} className="relative w-[80vw] shrink-0 flex flex-col items-center justify-center gap-8">
            <div className="w-full max-w-4xl h-[50vh] overflow-hidden rounded-md group">
              <motion.div 
                className="w-full h-full"
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=1600&auto=format&fit=crop" 
                  alt="Weaver"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </motion.div>
            </div>
            <div className="w-full max-w-4xl">
               <p className="font-heading text-2xl sm:text-3xl lg:text-4xl leading-tight text-foreground">
                  Suka was born from a deep love for handlooms and a desire to
                  change how they are perceived.
                </p>
            </div>
          </motion.div>

          {/* Item 3: Cinematic Focus (Text Below) */}
          <motion.div style={{ skewX: skew, originY: 0 }} className="w-[80vw] shrink-0 flex flex-col items-center justify-center gap-8">
            <div className="w-full max-w-4xl h-[50vh] overflow-hidden rounded-md group">
               <img 
                  src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=1200&auto=format&fit=crop" 
                  alt="Fabric Detail"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
            </div>
            <div className="w-full max-w-4xl  space-y-4">
                <h3 className="text-3xl lg:text-4xl font-heading font-semibold text-foreground italic">Not a forgotten craft,</h3>
                <p className="text-sm lg:text-lg text-muted-foreground leading-tight font-light">
                  We want the next generation to
                  take this tradition forward with pride — as a living, breathing art form. Every saree we document
                  is a step toward a future where Indian handlooms are
                  celebrated for their true worth.
                </p>
            </div>
          </motion.div>

          {/* Item 4: Call to action */}
          <motion.div style={{ skewX: skew, originY: 0 }} className="w-[60vw] shrink-0 flex flex-col items-center justify-center text-center space-y-12">
             <h2 className="font-heading text-5xl sm:text-7xl lg:text-6xl text-foreground">
               Join the Journey
             </h2>
             <Link
                href="/about"
                className={buttonVariants({ variant: "default", size: "lg" }) + " text-sm lg:text-base px-10 py-4 lg:px-8 lg:py-6 rounded-none transition-colors duration-500 uppercase tracking-widest"}
              >
                Explore The Story
              </Link>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  )
}
