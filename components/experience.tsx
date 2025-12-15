export default function Experience() {
  const experiences = [
    {
      year: "2024",
      title: "Freelance Web Developer",
      location: "Remote",
      description:
        "Created websites for small businesses and individuals. Provided basic hosting and deployment support.",
    },
    {
      year: "2024",
      title: "National Hackathon Participant",
      location: "Sétif, Algeria",
      description:
        "Participated in a competitive hackathon event showcasing full-stack development skills and innovative problem-solving abilities.",
    },
    {
      year: "2023-2024",
      title: "Cisco Packet Tracer",
      location: "Network Simulation Projects",
      description:
        "Designed and simulated enterprise-style network topologies. Configured DHCP, DNS, and basic network security. Implemented ACLs and basic firewall concepts. Tested network performance and fault tolerance.",
    },
  ]

  return (
    <section className="px-4 md:px-12 py-12 md:py-16 pb-24 md:pb-16 border-t border-border">
      <div className="max-w-3xl">
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-8">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <div key={idx} className="border-l-2 border-primary pl-6">
              <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3 mb-2">
                <span className="text-sm font-semibold text-primary">{exp.year}</span>
                <h3 className="text-base md:text-lg font-semibold text-foreground">{exp.title}</h3>
              </div>
              <p className="text-sm text-accent mb-2">{exp.location}</p>
              <p className="text-muted-foreground text-sm md:text-base">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
