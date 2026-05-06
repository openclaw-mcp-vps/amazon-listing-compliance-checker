import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Amazon Listing Compliance Checker',
  description: 'Check Amazon listings for policy violations, trademark issues, and restricted keywords before they cause account suspensions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d838d4fb-cb86-45f6-972f-76f04e15f70f"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
