"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function ContactForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium"
          >
            Name
          </label>
          <Input id="name" placeholder="Your name" />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium"
          >
            Email
          </label>
          <Input id="email" type="email" placeholder="your@email.com" />
        </div>
      </div>
      <div>
        <label
          htmlFor="subject"
          className="mb-1.5 block text-sm font-medium"
        >
          Subject
        </label>
        <Input id="subject" placeholder="How can we help?" />
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium"
        >
          Message
        </label>
        <Textarea
          id="message"
          placeholder="Tell us more..."
          rows={5}
        />
      </div>
      <Button type="submit" size="lg">
        Send Message
      </Button>
    </form>
  )
}
