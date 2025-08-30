"use client"
import * as React from "react"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"

const skillsData = [
  { name: "Curriculum Design", value: 95 },
  { name: "Student Engagement", value: 90 },
  { name: "Classroom Management", value: 85 },
  { name: "Digital Literacy & Tech Integration", value: 92 },
  { name: "Differentiated Instruction", value: 88 },
  { name: "Assessment & Feedback", value: 93 },
]

export function Skills() {
  return (
    <section id="skills" className="py-12 md:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <motion.h2 
          className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Professional Skills
        </motion.h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {skillsData.map((skill, i) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium">{skill.name}</h3>
                <span className="text-sm text-muted-foreground">{skill.value}%</span>
              </div>
              <SkillProgressBar value={skill.value} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillProgressBar({ value }: { value: number }) {
  const [progress, setProgress] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // A small delay to ensure the component is mounted before animation
          const timer = setTimeout(() => setProgress(value), 100);
          return () => clearTimeout(timer);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.5
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [value]);

  return <div ref={ref}><Progress value={progress} className="h-2 [&>div]:bg-accent" style={{transition: 'all 1s ease-in-out'}}/></div>;
}
