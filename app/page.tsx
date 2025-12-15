"use client"

import { useState } from "react"
import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Certificates from "@/components/certificates"
import Footer from "@/components/footer"
import ContactButton from "@/components/contact-button"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 md:ml-64">
        <Header activeSection={activeSection} setActiveSection={setActiveSection} />
        <div className="min-h-screen">
          {activeSection === "about" && (
            <>
              <Hero />
              <About />
            </>
          )}
          {activeSection === "skills" && <Skills />}
          {activeSection === "experience" && <Experience />}
          {activeSection === "certificates" && <Certificates />}
        </div>
        <Footer />
        <ContactButton />
      </main>
    </div>
  )
}
