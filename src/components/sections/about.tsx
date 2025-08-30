"use client"
import { motion } from "framer-motion"

export function About() {
  return (
    <motion.section 
      id="about" 
      className="py-12 md:py-24 bg-secondary"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I am a passionate educator with over a decade of experience dedicated to fostering a love for learning. My philosophy is that education should be an inspiring journey of discovery, and I strive to create an engaging and supportive environment where every student can thrive. I specialize in making complex subjects accessible and exciting, helping students to build confidence and achieve their full potential.
          </p>
        </div>
      </div>
    </motion.section>
  )
}
