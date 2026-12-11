# nilanjandeb.com

Personal site. Two full-screen sections: an intro with links, and a contact form.

## Stack

- Next.js 15 (App Router), React 19, plain CSS with tokens in `app/globals.css`
- Rethink Sans via `next/font/google`
- Nodemailer for the contact form
- Deployed on Vercel

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
```

## Contact form

`POST /api/contact` sends the message to your inbox (bcc) and an auto-reply to the sender. Set these variables (Vercel project settings, or `.env.local` for local runs):

| Variable | Notes |
| --- | --- |
| `SMTP_HOST` | SMTP server |
| `SMTP_PORT` | defaults to `587` |
| `SMTP_USER`, `SMTP_PASSWORD` | SMTP credentials |
| `SMTP_ALLOW_SECURE_CONNECTION` | `true` for implicit TLS (port 465) |
| `SENDER_EMAIL_NAME`, `SENDER_EMAIL_ADDRESS` | the From header of the auto-reply |
| `INBOX_EMAIL_ADDRESS` | where messages land, also the Reply-To |

## Layout

```
app/page.tsx              the two sections
app/layout.tsx            fonts, metadata, JSON-LD
app/globals.css           tokens, light and dark, all styles
app/api/contact/route.ts  contact form handler and email template
components/contact.tsx    the form
components/icons.tsx      GitHub and LinkedIn icons
lib/config.ts             links and email shown on the page
public/                   favicons, manifest, social image
```

To change the resume, GitHub, LinkedIn or email, edit `lib/config.ts`.
