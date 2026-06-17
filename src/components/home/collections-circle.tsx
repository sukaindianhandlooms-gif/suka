"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

const categories = [
  { 
    name: "Cotton", 
    img: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=600&auto=format&fit=crop"
  },
  { 
    name: "Silk", 
    img: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=600&auto=format&fit=crop"
  },
  { 
    name: "Tussar", 
    img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=600&auto=format&fit=crop"
  },
  { 
    name: "Muga",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop"
  },
  { 
    name: "Kalamkari", 
    img: "https://images.unsplash.com/photo-1558222218-b7b54eede3f3?q=80&w=600&auto=format&fit=crop"
  },
  { 
    name: "Pochampally", 
    img: "https://images.unsplash.com/photo-1610030469983-98e550d615e1?q=80&w=600&auto=format&fit=crop"
  },
]

function CollectionCard({ 
  cat, 
  index, 
  total, 
  scrollYProgress 
}: { 
  cat: { name: string; img: string }, 
  index: number, 
  total: number, 
  scrollYProgress: MotionValue<number> 
}) {
  const radiusX = 400; 
  const radiusY = 300;
  
  // Calculate angle
  const angle = (index * (Math.PI * 2) / total) - (Math.PI / 2);
  const targetX = Math.cos(angle) * radiusX;
  const targetY = Math.sin(angle) * radiusY;

  const rotations = [-10, -22, -5, -5, -20, 10];
  const targetRotate = rotations[index % rotations.length];

  // 24% Entry Window (0.0 to 0.24)
  // Each card's animation takes exactly 4% (0.04) of the scroll.
  // They animate sequentially: Card 0 (0-4%), Card 1 (4-8%), etc.
  const entryStart = index * 0.04;
  const entryEnd = entryStart + 0.04;

  // 24% Exit Window (0.76 to 1.0)
  // They exit sequentially in the same way during the last 24%.
  const exitStart = 0.76 + (index * 0.04);
  const exitEnd = exitStart + 0.04;

  const breakpoints = [entryStart, entryEnd, exitStart, exitEnd];

  // Transform timelines strictly bound to those 4 explicit points
  const x = useTransform(
    scrollYProgress, 
    breakpoints, 
    ["calc(-50% + 0px)", `calc(-50% + ${targetX}px)`, `calc(-50% + ${targetX}px)`, "calc(-50% + 0px)"]
  );
  const y = useTransform(
    scrollYProgress, 
    breakpoints, 
    ["calc(-50% + 0px)", `calc(-50% + ${targetY}px)`, `calc(-50% + ${targetY}px)`, "calc(-50% + 0px)"]
  );
  const rotate = useTransform(
    scrollYProgress, 
    breakpoints, 
    [0, targetRotate, targetRotate, 0]
  );
  const opacity = useTransform(
    scrollYProgress, 
    breakpoints, 
    [0, 1, 1, 0]
  );
  const scale = useTransform(
    scrollYProgress, 
    breakpoints, 
    [0, 1, 1, 0]
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      style={{ x, y, rotate, opacity, scale }}
      className="absolute left-1/2 top-1/2 w-72 sm:w-[200px] aspect-square z-20"
    >
      <Link href={`/shop?category=${cat.name}`} className="block w-full h-full group relative overflow-hidden rounded-md shadow-xl bg-background">
        <img 
          src={cat.img} 
          alt={cat.name} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white">
          <h3 className="font-heading text-3xl font-semibold mb-2">
            {cat.name}
          </h3>
        </div>
      </Link>
    </motion.div>
  )
}

export function CollectionsCircle() {
  const targetRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  })

  // Apply a softer spring physics smoother to the scroll progress.
  // Lower stiffness and higher mass creates a gentle, elegant float instead of a sharp snap.
  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 40, 
    damping: 15, 
    mass: 1.5,
    restDelta: 0.001 
  });

  return (
    <section ref={targetRef} className="relative h-[300vh] w-full  z-10">
      <div className="sticky top-12 flex h-screen items-center justify-center overflow-hidden">
        
        {/* The Center Text Block */}
        <div className="absolute z-30 text-center max-w-sm pointer-events-none text-foreground">
          <Badge variant="outline" className="mb-6 text-xs tracking-widest uppercase border-border">
            Collections
          </Badge>
          <h2 className="font-heading text-5xl md:text-6xl font-bold leading-tight">
            Our Fibers,
            <br />
            <span className="italic font-serif font-light opacity-90">Our Heritage</span>
          </h2>
          <p className="mt-6 text-muted-foreground font-medium">
            From vegetable fibers to the finest silks — each category is a universe of tradition.
          </p>
        </div>

        {/* The 6 Collections orbiting the center */}
        {categories.map((cat, i) => (
          <CollectionCard 
            key={cat.name} 
            cat={cat} 
            index={i} 
            total={categories.length} 
            scrollYProgress={smoothProgress} 
          />
        ))}

      </div>
    </section>
  )
}
