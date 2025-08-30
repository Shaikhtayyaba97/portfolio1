import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, BookOpen, Presentation, UserCheck } from "lucide-react"

const highlights = [
  {
    icon: <BookOpen className="w-8 h-8 text-accent" />,
    title: "10+ Years Experience",
    description: "Extensive background in both public and private school environments.",
  },
  {
    icon: <Presentation className="w-8 h-8 text-accent" />,
    title: "Subjects Taught",
    description: "Expertise in Mathematics, Physics, and Computer Science.",
  },
  {
    icon: <Award className="w-8 h-8 text-accent" />,
    title: "Teacher of the Year",
    description: "Awarded in 2021 for innovative teaching methods and student success.",
  },
  {
    icon: <UserCheck className="w-8 h-8 text-accent" />,
    title: "Certified Educator",
    description: "Fully certified with a Master's degree in Education.",
  },
]

export function Highlights() {
  return (
    <section className="py-12 md:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((highlight, index) => (
            <Card key={index} className="text-center group hover:scale-105 hover:shadow-xl transition-transform duration-300">
              <CardHeader className="items-center">
                {highlight.icon}
                <CardTitle className="mt-4 font-headline">{highlight.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
