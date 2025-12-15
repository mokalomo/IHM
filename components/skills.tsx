export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "React Native", "JavaScript", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "SQL Databases", "REST APIs", "Server Architecture"],
    },
    {
      title: "Networking",
      skills: ["Routing & Switching", "VLANs", "Subnetting", "Network Design", "Protocol Analysis"],
    },
  ]

  return (
    <section className="px-4 md:px-12 py-12 md:py-16 pb-24 md:pb-16 border-t border-border">
      <div className="max-w-3xl">
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-8">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-sm font-semibold text-primary mb-4 uppercase">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-3 py-1 text-sm bg-card border border-border text-foreground rounded-full hover:border-primary transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
