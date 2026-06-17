"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { useId } from "react"

interface GlobalScrollThreadProps {
  path: string
  className?: string
  viewBox?: string
  width?: string | number
  height?: string | number
}

export function GlobalScrollThread({
  path,
  className = "",
  viewBox = "0 0 100 1000",
  width = "100%",
  height = "100%",
}: GlobalScrollThreadProps) {
  const clipId = useId()

  // Track scroll progress of the entire window (0 to 1)
  const { scrollYProgress } = useScroll()

  // Map the progress directly to the clip height percentage.
  // This ensures it starts exactly at 0% at the top and ends exactly at 100% at the bottom,
  // while removing the spring lag that caused it to feel "behind".
  const clipHeight = useTransform(scrollYProgress, (v) => `${v * 100}%`)

  return (
    <div className={`pointer-events-none absolute inset-0 z-0 flex justify-center overflow-hidden ${className}`}>
      <svg
        viewBox={viewBox}
        width={width}
        height={height}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <clipPath id={clipId}>
          <motion.rect
            x="0"
            y="0"
            width="100%"
            style={{ height: clipHeight }}
          />
        </clipPath>

        <path
          d={path}
          stroke="currentColor"
          strokeOpacity={0.05}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
        
        <path
          d={path}
          stroke="currentColor"
          className="text-primary" 
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          clipPath={`url(#${clipId})`}
        />
      </svg>
    </div>
  )
}
