import Image from "next/image"

export default function Hero() {
  return (
    <section className="px-4 md:px-12 py-12 md:py-32 pb-6 md:pb-8">
      <div className="max-w-3xl">
        <div className="mb-6 md:mb-8">
          <Image
            src="/images/profile.jpg"
            alt="Mohamed El Fateh"
            width={120}
            height={120}
            className="rounded-full border-4 border-primary/20 shadow-lg"
          />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-balance text-foreground mb-4 md:mb-4">
          Full-Stack Developer & Network Specialist
        </h1>
        <p className="text-base md:text-base text-muted-foreground max-w-2xl text-pretty leading-relaxed">
          Building modern web applications with React and React Native, combined with deep expertise in network
          infrastructure.
        </p>
      </div>
    </section>
  )
}
