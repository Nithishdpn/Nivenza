# PJN_WEB

PJN Technologies corporate website built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Configuration

Copy `.env.example` to `.env.local` and configure SMTP or Resend credentials for contact form email delivery. Never commit `.env.local`.

## Verification & Build

```bash
npm run typecheck
npm run lint
npm run build
```
