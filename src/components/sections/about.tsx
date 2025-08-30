"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import { BookCheck } from "lucide-react"

export function About() {
  return (
    <motion.section 
      id="about" 
      className="py-12 md:py-24 bg-secondary"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src="https://picsum.photos/seed/teacher/600/800"
              alt="Alex Doe in a classroom setting"
              data-ai-hint="teacher classroom"
              width={600}
              height={800}
              className="rounded-lg shadow-2xl object-cover w-full h-auto aspect-[3/4]"
            />
          </motion.div>
          <div className="md:col-span-3">
            <motion.h2 
              className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              About Me
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed mb-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              I am a passionate educator with over a decade of experience dedicated to fostering a love for learning. I specialize in making complex subjects accessible and exciting, helping students to build confidence and achieve their full potential.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="font-headline text-2xl font-semibold mb-4 flex items-center gap-3">
                <BookCheck className="w-7 h-7 text-primary" />
                My Philosophy
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I believe education should be an inspiring journey of discovery. My goal is to create an engaging and supportive environment where every student can thrive, feel valued, and is empowered to ask questions, explore their curiosity, and develop a lifelong passion for knowledge.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
