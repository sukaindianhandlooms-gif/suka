"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { HeroScroll } from "@/components/home/hero-scroll"
import { GlobalScrollThread } from "@/components/home/scroll-thread"
import { ScrollTextReveal } from "@/components/home/scroll-text-reveal"
import { CollectionsCircle } from "@/components/home/collections-circle"
import { MissionComplex } from "@/components/home/mission-complex"
import { ImpactSection } from "@/components/home/impact"
import { WallOfLove } from "@/components/home/wall-of-love"

export default function Home() {
  return (
    <div className="relative w-full">
      {/* The Unified Global Background Thread */}
      <GlobalScrollThread 
        // A smooth, meandering organic path with slight kinks to look like a real thread
        // curving back and forth down the 1000-unit vertical box.
        path="M 50 0 C 45 20, 65 35, 55 50 C 45 65, 30 75, 40 100 C 50 125, 40 140, 30 160 C 20 180, 25 190, 22 210 C 19 230, 35 240, 42 260 C 49 280, 55 290, 65 310 C 75 330, 80 340, 78 360 C 76 380, 65 390, 70 410 C 75 430, 85 440, 80 460 C 75 480, 65 490, 60 510 C 55 530, 45 540, 40 560 C 35 580, 25 590, 30 610 C 35 630, 20 640, 22 660 C 24 680, 20 690, 28 710 C 36 730, 40 740, 50 760 C 60 780, 75 790, 80 810 C 85 830, 80 840, 75 860 C 70 880, 85 890, 82 910 C 79 930, 70 940, 65 960 C 60 980, 55 990, 50 1000"
      />

      {/* Hero Section */}
      <HeroScroll />

      {/* Weaver's Story Text Reveal */}
      <ScrollTextReveal text="Every thread carries a heartbeat. Before it becomes fabric, it is a story woven by hands that have held the craft for generations. This is the journey of the weave." />

      {/* Mission Section - Complex Animation Layout */}
      <MissionComplex />

      {/* Collections Section - Circular Explosion Layout */}
      <CollectionsCircle />

      {/* Impact Section */}
      <ImpactSection />

      {/* Wall of Love Section */}
      <WallOfLove />
    </div>
  )
}
