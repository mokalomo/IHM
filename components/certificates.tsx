export default function Certificates() {
  const certificates = [
    {
      title: "CCNA 1",
      issuer: "Cisco Network Academy",
      status: "Completed",
    },
    {
      title: "CCNA 2",
      issuer: "Cisco Network Academy",
      status: "Completed",
    },
    {
      title: "CCNA 3",
      issuer: "Cisco Network Academy",
      status: "Completed",
    },
    {
      title: "National Hackathon - 4th Place",
      issuer: "Sétif, Algeria",
      status: "2024",
    },
  ]

  return (
    <section className="px-4 md:px-12 py-12 md:py-16 pb-24 md:pb-16 border-t border-border">
      <div className="max-w-3xl">
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-8">Certificates</h2>
        <div className="grid gap-4">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="p-5 md:p-4 bg-card border border-border rounded-lg hover:border-primary transition-colors"
            >
              <h3 className="font-semibold text-foreground mb-1">{cert.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{cert.issuer}</p>
              <span className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded">{cert.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
