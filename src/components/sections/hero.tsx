"use client"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import * as React from "react"
import { motion } from "framer-motion"

const handleScrollTo = (e: React.MouseEvent<HTMLElement>, selector: string) => {
  e.preventDefault();
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export function Hero() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 xl:py-48 overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center space-y-4 text-center lg:text-left"
          >
            <div className="space-y-4">
              <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
                Alex Doe
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto lg:mx-0">
                A passionate educator dedicated to fostering creativity, critical thinking, and a lifelong love of learning in every student.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-2 min-[400px]:flex-row mx-auto lg:mx-0"
            >
                <Button size="lg" onClick={(e) => handleScrollTo(e, '#experience')}>View My Journey</Button>
                <Button size="lg" variant="secondary" onClick={(e) => handleScrollTo(e, '#contact')}>Get In Touch</Button>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0, 0.71, 0.2, 1.01]
            }}
          >
            <Image
              src="/teacher-portrait.png"
              alt="Teacher portrait"
              data-ai-hint="teacher portrait"
              width={600}
              height={600}
              className="mx-auto aspect-square overflow-hidden rounded-full object-cover shadow-2xl"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
