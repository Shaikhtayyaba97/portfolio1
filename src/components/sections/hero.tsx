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
    <section id="home" className="relative h-[90vh] min-h-[700px] w-full flex items-center">
      <Image
        src="https://images.unsplash.com/photo-1573166953836-06864DC70a21?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Teacher helping a student"
        data-ai-hint="teacher student"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
      <div className="container relative px-4 md:px-6">
        <div className="max-w-2xl text-left text-white space-y-6">
          <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            Alex Doe
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed">
            Educating with Passion, Inspiring with Purpose
          </p>
          <div className="flex flex-col sm:flex-row items-start justify-start gap-4 mt-8">
            <Button size="lg" onClick={(e) => handleScrollTo(e, '#experience')}>View Experience</Button>
            <Button size="lg" variant="secondary" onClick={(e) => handleScrollTo(e, '#contact')}>Contact Me</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
