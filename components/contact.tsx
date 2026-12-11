"use client"

import type React from "react"
import { useState } from "react"
import { Send, CheckCircle, AlertCircle } from "lucide-react"
import { PenButton, PenField, SectionHead, Sheet, Underline } from "@/components/looseleaf/paper"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormStatus {
  type: "idle" | "loading" | "success" | "error"
  message: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", subject: "", message: "" })
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ type: "loading", message: "Sending message..." })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const result = await response.json()

      if (response.ok) {
        setStatus({ type: "success", message: result.message })
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else {
        setStatus({ type: "error", message: result.error || "Failed to send message" })
      }
    } catch (error) {
      setStatus({ type: "error", message: "Network error. Please try again." })
    }
  }

  const busy = status.type === "loading"

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead eyebrow="Contact" id="contact-title" className="mb-14">
          Get In <Underline seed="h-contact">Touch</Underline>
        </SectionHead>

        <div className="max-w-2xl">
            <Sheet stock="paper" seed="contact-form" still tape="both" rotate={0.5} index={5}>
              <form onSubmit={handleSubmit} className="ll-form">
                <div className="ll-form-row">
                  <div>
                    <label htmlFor="name">Name *</label>
                    <PenField seed="f-name">
                      <input id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Your name" required disabled={busy} autoComplete="name" />
                    </PenField>
                  </div>
                  <div>
                    <label htmlFor="email">Email *</label>
                    <PenField seed="f-email">
                      <input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="your.email@example.com" required disabled={busy} autoComplete="email" />
                    </PenField>
                  </div>
                </div>
                <div>
                  <label htmlFor="subject">Subject *</label>
                  <PenField seed="f-subject">
                    <input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} placeholder="What's this about?" required disabled={busy} />
                  </PenField>
                </div>
                <div>
                  <label htmlFor="message">Message *</label>
                  <PenField seed="f-message" h={140}>
                    <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} placeholder="Your message..." rows={5} required disabled={busy} />
                  </PenField>
                </div>

                {status.type !== "idle" && (
                  <p
                    className="ll-status"
                    data-type={status.type}
                    role={status.type === "error" ? "alert" : "status"}
                  >
                    {status.type === "success" && <CheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    {status.type === "error" && <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    {status.type === "loading" && <span className="ll-spinner" aria-hidden="true" />}
                    <span>{status.message}</span>
                  </p>
                )}

                <div>
                  <PenButton type="submit" seed="btn-send" disabled={busy}>
                    <Send aria-hidden="true" />
                    {busy ? "Sending..." : "Send Message"}
                  </PenButton>
                </div>
              </form>
            </Sheet>
        </div>
      </div>
    </section>
  )
}
