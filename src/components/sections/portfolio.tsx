import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Image from "next/image"

const portfolioItems = [
  {
    title: "Interactive Physics Simulation",
    description: "Developed a web-based simulation to help students visualize complex physics concepts.",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d9e33917?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "science project",
  },
  {
    title: "Gamified Math Quizzes",
    description: "Created engaging, game-like quizzes that increased student participation and scores.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "students computer",
  },
  {
    title: "Student-Led Tech Projects",
    description: "Mentored students in creating their own technology projects, from websites to simple robots.",
    image: "https://images.unsplash.com/photo-1678846939938-3f86873528b9?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "robotics children",
  },
  {
    title: "AP Curriculum Overhaul",
    description: "Redesigned the AP Computer Science curriculum, leading to a 20% increase in exam pass rates.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "lesson plan",
  },
  {
    title: "Virtual Science Fair",
    description: "Organized and hosted the school's first fully-virtual science fair during remote learning.",
    image: "https://images.unsplash.com/photo-1554415707-6e8cf6b3fe23?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "online presentation",
  },
  {
    title: "Peer Tutoring Program",
    description: "Established a successful peer tutoring program that improved grades for over 100 students.",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=600&h=400&auto=format&fit=crop",
    aiHint: "students collaborating",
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
