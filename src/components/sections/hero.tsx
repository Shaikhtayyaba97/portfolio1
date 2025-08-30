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
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
                Alex Doe
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                A passionate educator dedicated to fostering creativity, critical thinking, and a lifelong love of learning in every student.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button size="lg" onClick={(e) => handleScrollTo(e, '#experience')}>View My Journey</Button>
                <Button size="lg" variant="secondary" onClick={(e) => handleScrollTo(e, '#contact')}>Get In Touch</Button>
            </div>
          </div>
          <Image
            src="https://images.unsplash.com/photo-1573166953836-06864DC70a21?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Teacher helping a student"
            data-ai-hint="teacher student"
            width={600}
            height={600}
            className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full"
          />
        </div>
      </div>
    </section>
  )
}
