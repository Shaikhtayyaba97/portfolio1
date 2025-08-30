import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const blogPosts = [
  {
    title: "The Future of AI in Education",
    excerpt: "Exploring how artificial intelligence can be a tool for personalized learning, not a replacement for teachers.",
    date: "July 15, 2024",
  },
  {
    title: "5 Project-Based Learning Ideas for STEM",
    excerpt: "Engage your students with these hands-on projects that make science and math fun and practical.",
    date: "June 28, 2024",
  },
  {
    title: "Cultivating a Growth Mindset in the Classroom",
    excerpt: "Strategies for helping students embrace challenges and see failure as a learning opportunity.",
    date: "May 1, 2024",
  },
]

export function Blog() {
  return (
    <section id="blog" className="py-12 md:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
          From My Desk
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{post.title}</CardTitle>
                <p className="text-sm text-muted-foreground pt-1">{post.date}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{post.excerpt}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="link" asChild className="p-0">
                  <Link href="#">Read More &rarr;</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
