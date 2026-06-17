"use client"
import { motion } from "motion/react"
import { Video, MessageCircleHeart } from "lucide-react"
import { HeroVideoPlayer } from "./hero-video-player"

// These would eventually be populated via Shopify Metafields
const testimonials = [
  { id: 1, type: "image", media: "https://placehold.co/600x750/128C7E/FFFFFF?text=WhatsApp+Screenshot", aspect: "aspect-[3/4]" },
  { id: 2, type: "video", media: "https://www.w3schools.com/html/mov_bbb.mp4", aspect: "aspect-[4/5]" },
  { id: 3, type: "image", media: "https://placehold.co/600x600/128C7E/FFFFFF?text=WhatsApp+Screenshot", aspect: "aspect-square" },
  { id: 4, type: "image", media: "https://placehold.co/600x800/128C7E/FFFFFF?text=WhatsApp+Screenshot", aspect: "aspect-[4/5]" },
  { id: "cta", type: "cta" },
  { id: 5, type: "image", media: "https://placehold.co/540x960/128C7E/FFFFFF?text=WhatsApp+Screenshot", aspect: "aspect-[3/4]" },
  { id: 6, type: "video", media: "https://www.w3schools.com/html/mov_bbb.mp4", aspect: "aspect-square" },
  { id: 7, type: "image", media: "https://placehold.co/600x800/128C7E/FFFFFF?text=WhatsApp+Screenshot", aspect: "aspect-[4/5]" },
  { id: 8, type: "image", media: "https://placehold.co/600x600/128C7E/FFFFFF?text=WhatsApp+Screenshot", aspect: "aspect-square" },
]

export function WallOfLove() {
  return (
    <div className="w-full py-32  text-foreground relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-20 text-center flex flex-col items-center">
          <h2 className="text-sm font-semibold tracking-[0.3em] uppercase text-muted-foreground mb-4">Wall of Love</h2>
          <p className="text-4xl md:text-6xl font-serif max-w-2xl leading-tight">
            Stories from our <span className="italic">community</span>.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="break-inside-avoid"
            >
              {item.type === "cta" ? (
                <div className="bg-primary text-primary-foreground p-8 rounded-2xl flex flex-col justify-center h-full min-h-[300px] shadow-xl hover:scale-[1.02] transition-transform duration-500 w-full">
                  <h3 className="text-3xl font-serif mb-4">Share your love</h3>
                  <p className="text-primary-foreground/80 mb-8">We&apos;d be honored to feature your story on our wall. How would you like to share?</p>
                  
                  <div className="flex flex-col gap-4">
                    <button className="flex items-center justify-center gap-3 w-full bg-background text-foreground py-4 px-6 rounded-full font-medium hover:scale-[1.02] transition-transform">
                      <Video className="w-5 h-5" />
                      <span>Record a Video</span>
                    </button>
                    
                    <button className="flex items-center justify-center gap-3 w-full border border-primary-foreground/30 py-4 px-6 rounded-full font-medium hover:bg-primary-foreground/10 transition-colors">
                      <MessageCircleHeart className="w-5 h-5" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-muted/30 border border-border/50 rounded-2xl overflow-hidden hover:border-primary/20 transition-colors duration-300">
                  {item.type === "image" && item.media && (
                    <div className="w-full relative leading-none">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={item.media} 
                        alt="Testimonial screenshot" 
                        className={`w-full block object-cover object-top ${item.aspect || "h-auto"}`}
                        loading="lazy" 
                      />
                    </div>
                  )}
                  
                  {item.type === "video" && item.media && (
                    <HeroVideoPlayer 
                      videoSrc={item.media} 
                      containerClassName={`group relative w-full flex cursor-pointer items-center justify-center overflow-hidden bg-black z-10 leading-none ${item.aspect || "aspect-[4/5]"}`}
                      videoClassName="h-full w-full block object-cover opacity-80 transition-all duration-500 group-hover:opacity-100 pointer-events-none"
                      thumbnailAutoPlay={false}
                    />
                  )}
                </div>
              )}
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  )
}
