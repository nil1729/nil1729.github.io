import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

interface ContactFormData {
  name: string
  email: string
  subject?: string
  message: string
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function createEmailTemplate(name: string, email: string, subject: string, message: string) {
  const text = [
    `Hi ${name},`,
    "",
    "Thanks for your message. I read every one and will reply soon.",
    "",
    `Subject: ${subject}`,
    "",
    message,
    "",
    "Nilanjan",
    "nilanjandeb.com",
  ].join("\n")

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 560px; color: #111; font-size: 15px; line-height: 1.6;">
      <p>Hi ${escapeHtml(name)},</p>
      <p>Thanks for your message. I read every one and will reply soon.</p>
      <p style="margin: 24px 0; padding-left: 14px; border-left: 2px solid #ddd; color: #555; white-space: pre-wrap;"><strong>${escapeHtml(subject)}</strong>\n${escapeHtml(message)}</p>
      <p>Nilanjan<br><a href="https://nilanjandeb.com" style="color: #555;">nilanjandeb.com</a></p>
    </div>
  `

  return {
    to: email,
    bcc: process.env.INBOX_EMAIL_ADDRESS,
    from: `${process.env.SENDER_EMAIL_NAME} <${process.env.SENDER_EMAIL_ADDRESS}>`,
    replyTo: process.env.INBOX_EMAIL_ADDRESS,
    subject: `Re: ${subject}`,
    text,
    html,
  }
}

function createNodemailerAgent() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number.parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_ALLOW_SECURE_CONNECTION === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  })
  return transporter
}

async function sendThroughNodeMailer(mailObj: any) {
  const mailAgent = createNodemailerAgent()
  const info = await mailAgent.sendMail(mailObj)
  console.log(`Email sent successfully: ${info.messageId}`)
  return info
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()
    const { name, email, message } = body
    const subject = body.subject?.trim() || "Message from nilanjandeb.com"

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Create and send email
    const emailTemplate = createEmailTemplate(name, email, subject, message)
    await sendThroughNodeMailer(emailTemplate)

    return NextResponse.json({ message: "Message sent successfully!" }, { status: 200 })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 })
  }
}
