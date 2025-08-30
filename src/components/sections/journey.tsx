"use client"
import { motion } from "framer-motion"

const journeyData = [
  {
    date: "2018 - Present",
    title: "Lead Science Teacher",
    school: "Northwood High School",
    description: "Led the science department, developed new curriculum for AP Physics, and mentored junior teachers. Increased student engagement by 40%.",
  },
  {
    date: "2015 - 2018",
    title: "Mathematics Teacher",
    school: "Riverdale Middle School",
    description: "Taught 7th and 8th-grade math. Coached the Mathletes team to a state championship victory in 2017.",
  },
  {
    date: "2012 - 2015",
    title: "Junior Teacher",
    school: "Oak Valley Elementary",
    description: "Started my teaching career focusing on foundational science and math concepts for young learners.",
  },
  {
    date: "2010 - 2012",
    title: "Master of Education",
    school: "State University",
    description: "Graduated with honors, specializing in Secondary Science Education.",
  },
]

export function Journey() {
  return (
    <section id="experience" className="py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <motion.h2 
          className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My Teaching Journey
        </motion.h2>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" aria-hidden="true"></div>
          {journeyData.map((item, index) => (
            <motion.div 
              key={index} 
              className="relative mb-12 last:mb-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex items-center w-full">
                {/* Mobile view */}
                <div className="md:hidden w-full ml-12">
                   <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
                   >
                    <div className="p-6 bg-card rounded-lg shadow-md border">
                      <p className="text-sm text-muted-foreground mb-1">{item.date}</p>
                      <h3 className="font-headline text-xl font-semibold">{item.title}</h3>
                      <p className="text-md font-medium text-primary mb-2">{item.school}</p>
                      <p className="text-sm text-card-foreground/80">{item.description}</p>
                    </div>
                  </motion.div>
                </div>

                {/* Desktop view */}
                <div className={`hidden md:flex w-full items-center ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                  <div className="w-1/2">
                    <motion.div 
                      className={`${index % 2 === 1 ? 'pr-8 text-right' : 'pl-8'}`}
                      initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
                    >
                      <div className="p-6 bg-card rounded-lg shadow-md border">
                        <p className="text-sm text-muted-foreground mb-1">{item.date}</p>
                        <h3 className="font-headline text-xl font-semibold">{item.title}</h3>
                        <p className="text-md font-medium text-primary mb-2">{item.school}</p>
                        <p className="text-sm text-card-foreground/80">{item.description}</p>
                      </div>
                    </motion.div>
                  </div>
                  <div className="w-1/2"></div>
                </div>

                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <motion.div 
                    className="w-4 h-4 rounded-full bg-primary border-4 border-card"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.2 }}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
