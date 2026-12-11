"use client"

import { useState } from "react"

type Status = { type: "idle" | "loading" | "success" | "error"; message: string }

export default function Contact() {
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" })
  const busy = status.type === "loading"

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus({ type: "loading", message: "Sending…" })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const result = await response.json()

      if (response.ok) {
        setStatus({ type: "success", message: "Sent. Thanks, I'll reply soon." })
        form.reset()
      } else {
        setStatus({ type: "error", message: result.error || "Could not send. Please try again." })
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please try again." })
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Contact">
      <div className="field-row">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required disabled={busy} autoComplete="name" />
      </div>
      <div className="field-row">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required disabled={busy} autoComplete="email" />
      </div>
      <div className="field-row">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required disabled={busy} rows={6} />
      </div>

      <div className="form-foot">
        <button type="submit" className="key key--primary" disabled={busy}>
          {busy ? "Sending…" : "Send message"}
        </button>
        {status.type !== "idle" && (
          <p className="status" data-type={status.type} role={status.type === "error" ? "alert" : "status"}>
            {status.message}
          </p>
        )}
      </div>
    </form>
  )
}
