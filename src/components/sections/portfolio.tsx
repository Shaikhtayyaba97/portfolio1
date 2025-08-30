import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Image from "next/image"

const portfolioItems = [
  {
    title: "Interactive Physics Simulation",
    description: "Developed a web-based simulation to help students visualize complex physics concepts.",
    image: "https://picsum.photos/600/400?random=13",
    aiHint: "classroom whiteboard",
  },
  {
    title: "Gamified Math Quizzes",
    description: "Created engaging, game-like quizzes that increased student participation and scores.",
    image: "https://picsum.photos/600/400?random=14",
    aiHint: "classroom students",
  },
  {
    title: "Student-Led Tech Projects",
    description: "Mentored students in creating their own technology projects, from websites to simple robots.",
    image: "https://picsum.photos/600/400?random=15",
    aiHint: "workshop coding",
  },
  {
    title: "AP Curriculum Overhaul",
    description: "Redesigned the AP Computer Science curriculum, leading to a 20% increase in exam pass rates.",
    image: "https://picsum.photos/600/400?random=16",
    aiHint: "classroom lesson",
  },
  {
    title: "Virtual Science Fair",
    description: "Organized and hosted the school's first fully-virtual science fair during remote learning.",
    image: "https://picsum.photos/600/400?random=17",
    aiHint: "workshop presentation",
  },
  {
    title: "Peer Tutoring Program",
    description: "Established a successful peer tutoring program that improved grades for over 100 students.",
    image: "https://picsum.photos/600/400?random=18",
    aiHint: "classroom group",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
          Teaching Portfolio
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <Card key={item.title} className="overflow-hidden group">
              <div className="aspect-video overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  data-ai-hint={item.aiHint}
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-headline">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
