"use client"

import { useState } from "react"
import { MessageCircle, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function ContactButton() {
  const [open, setOpen] = useState(false)

  const handleWhatsApp = () => {
    window.open("https://wa.me/213557258385", "_blank")
    setOpen(false)
  }

  const handlePhone = () => {
    window.location.href = "tel:+213557258385"
    setOpen(false)
  }

  const handleEmail = () => {
    window.location.href = "mailto:mohamedelfateh_ouamane@univ-biskra.dz"
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 z-50 rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-all"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Contact Me</DialogTitle>
          <DialogDescription>Choose your preferred way to get in touch</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 py-4">
          <Button variant="outline" className="justify-start gap-3 h-auto py-4 bg-transparent" onClick={handleWhatsApp}>
            <MessageCircle className="h-5 w-5 text-green-500" />
            <div className="text-left">
              <div className="font-semibold">WhatsApp</div>
              <div className="text-sm text-muted-foreground">+213 557 258 385</div>
            </div>
          </Button>

          <Button variant="outline" className="justify-start gap-3 h-auto py-4 bg-transparent" onClick={handlePhone}>
            <Phone className="h-5 w-5 text-blue-500" />
            <div className="text-left">
              <div className="font-semibold">Phone</div>
              <div className="text-sm text-muted-foreground">0557258385</div>
            </div>
          </Button>

          <Button variant="outline" className="justify-start gap-3 h-auto py-4 bg-transparent" onClick={handleEmail}>
            <Mail className="h-5 w-5 text-red-500" />
            <div className="text-left">
              <div className="font-semibold">Email</div>
              <div className="text-sm text-muted-foreground">mohamedelfateh_ouamane@univ-biskra.dz</div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
