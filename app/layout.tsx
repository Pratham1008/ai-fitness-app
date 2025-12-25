import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Trainwise | AI Fitness Coach",
  description: "Personalized workout and diet plans powered by advanced AI technology",
  keywords: ["fitness", "AI", "workout", "diet", "personal trainer", "health"],
  authors: [{ name: "Trainwise" }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <ThemeToggle />
          <Toaster richColors position="top-center" expand={false} />
        </ThemeProvider>
      </body>
    </html>
  )
}
