"use client"

import { Mail, MessageSquare, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import Link from "next/link"

export function FloatingActionButton() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground z-40"
          aria-label="Contact options"
        >
          <MessageSquare className="h-7 w-7" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2 mb-2" side="top" align="end">
        <div className="flex flex-col gap-2">
          <Button variant="ghost" asChild className="justify-start gap-2">
            <Link href="https://wa.me/1234567890" target="_blank">
              <Phone className="h-4 w-4" />
              <span>WhatsApp</span>
            </Link>
          </Button>
          <Button variant="ghost" asChild className="justify-start gap-2">
            <Link href="mailto:alex.doe@example.com">
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
