"use client"

import { ThemeProvider } from "next-themes"
import { Toaster } from "sonner"
import { TooltipProvider } from "@radix-ui/react-tooltip"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <TooltipProvider delayDuration={300} skipDelayDuration={0}>
        {children}
        <Toaster
          position="bottom-right"
          duration={4000}
          toastOptions={{
            className:
              "bg-card text-card-foreground border-border text-sm",
          }}
        />
      </TooltipProvider>
    </ThemeProvider>
  )
}
