"use client"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import * as React from "react"

const handleScrollTo = (e: React.MouseEvent<HTMLElement>, selector: string) => {
  e.preventDefault();
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export function Hero() {
  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center text-white">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="Teacher in a classroom"
        data-ai-hint="classroom teaching"
        fill
        className="object-cover -z-10"
        priority
      />
      <div className="absolute inset-0 bg-black/50 -z-10" />
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Alex Doe
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80">
            Educating with Passion, Inspiring with Purpose
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
            <Button size="lg" onClick={(e) => handleScrollTo(e, '#experience')}>View Experience</Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="/resume.pdf" download>Download CV</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black" onClick={(e) => handleScrollTo(e, '#contact')}>Contact Me</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
