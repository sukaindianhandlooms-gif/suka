"use client"
import { motion } from "motion/react"

const stats = [
  { 
    value: "500", 
    suffix: "+",
    label: "Weavers Supported", 
    img: "https://images.unsplash.com/photo-1605810754227-2b7201fa6252?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    value: "15", 
    suffix: "+",
    label: "Clusters Partnered", 
    img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    value: "2000", 
    suffix: "+",
    label: "Sarees Documented", 
    img: "https://images.unsplash.com/photo-1610031649870-20516fc9cd25?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    value: "6", 
    suffix: "",
    label: "States Covered", 
    img: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop" 
  },
]

export function ImpactSection() {
  return (
    <div className="w-full py-24 bg-transparent text-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
           <h2 className="text-lg md:text-xl font-medium uppercase tracking-widest text-muted-foreground mb-4">Our Imprint</h2>
           <p className="text-4xl md:text-6xl font-serif leading-tight text-foreground">
             Preserving <span className="italic">heritage</span>.<br />Touching <span className="italic">lives</span>.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="group relative h-[300px] md:h-[350px] w-full rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url('${stat.img}')` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 group-hover:from-black/70 group-hover:via-black/20 group-hover:to-transparent transition-colors duration-700" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                <div className="flex justify-end">
                  <motion.div 
                    initial={{ rotate: -45, opacity: 0 }}
                    whileInView={{ rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + (i * 0.1) }}
                    className="w-10 h-10 rounded-full border border-white/50 flex items-center justify-center backdrop-blur-sm group-hover:bg-white group-hover:text-black transition-colors"
                  >
                    ↗
                  </motion.div>
                </div>
                
                <div>
                  <div className="flex items-baseline overflow-hidden mb-2">
                    <motion.span 
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 + (i * 0.1), ease: "easeOut" }}
                      className="text-7xl font-serif tracking-tighter"
                    >
                      {stat.value}
                    </motion.span>
                    <motion.span 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.8 + (i * 0.1) }}
                      className="text-4xl text-white/80 font-light"
                    >
                      {stat.suffix}
                    </motion.span>
                  </div>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + (i * 0.1) }}
                    className="text-sm font-medium uppercase tracking-widest text-white/90"
                  >
                    {stat.label}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
