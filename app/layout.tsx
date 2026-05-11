import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Runway Calculator — Startup Burn Rate & Runway Predictions',
  description: 'Track startup expenses, calculate burn rate, and predict runway with scenario modeling. Built for founders and CFOs who need clarity on their financial future.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fc3ad9b5-9378-4ca3-a62b-f46aae377dea"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
