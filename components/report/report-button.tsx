"use client"

import { Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ReportButtonProps {
  onClick?: () => void
}

export function ReportButton({ onClick }: ReportButtonProps) {
  return (
    <Button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-20 h-14 gap-2 rounded-full px-6 shadow-lg"
      size="lg"
    >
      <Camera className="h-5 w-5" />
      Reportar
    </Button>
  )
}
