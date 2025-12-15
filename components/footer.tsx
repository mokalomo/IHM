export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="px-4 md:px-12 py-8 pb-24 md:pb-8 border-t border-border">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {currentYear} Mohamed El Fateh. All rights reserved.</p>
        <p className="text-sm text-muted-foreground">Built with React & Next.js</p>
      </div>
    </footer>
  )
}
