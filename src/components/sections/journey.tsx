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
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
          My Teaching Journey
        </h2>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" aria-hidden="true"></div>
          {journeyData.map((item, index) => (
            <div key={index} className="relative mb-12 last:mb-0">
              <div className={`flex items-center w-full ${index % 2 === 1 ? 'flex-row-reverse justify-end' : 'justify-end'}`}>
                <div className="w-1/2">
                   <div className={`${index % 2 === 1 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="p-6 bg-card rounded-lg shadow-md border">
                      <p className="text-sm text-muted-foreground mb-1">{item.date}</p>
                      <h3 className="font-headline text-xl font-semibold">{item.title}</h3>
                      <p className="text-md font-medium text-primary mb-2">{item.school}</p>
                      <p className="text-sm text-card-foreground/80">{item.description}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-primary border-4 border-card"></div>
                </div>
                <div className="w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
