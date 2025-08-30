"use client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "Parent",
    quote: "Mr. Doe is an incredible educator. Our daughter has developed a newfound love for science, and her confidence has soared. We couldn't be more grateful for his dedication.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  },
  {
    name: "Michael Chen",
    title: "Student, Class of 2023",
    quote: "His physics class was challenging but so rewarding. Mr. Doe has a way of explaining complex topics that just clicks. He prepared me so well for college.",
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
  },
  {
    name: "Dr. Emily Carter",
    title: "Principal, Northwood High",
    quote: "Alex is a cornerstone of our science department. His innovative teaching methods and unwavering commitment to student success are an inspiration to us all.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026707d",
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5
    },
  }),
};

export function Testimonials() {
  return (
    <section id="testimonials" className="py-12 md:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <motion.h2 
          className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          What Others Say
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.name} custom={index} variants={cardVariants}>
              <Card className="flex flex-col justify-between h-full">
                <CardHeader className="pb-4">
                  <Quote className="w-8 h-8 text-accent mb-4" />
                  <p className="text-card-foreground/90 italic">"{testimonial.quote}"</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
