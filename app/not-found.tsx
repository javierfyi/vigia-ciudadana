import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-background px-4">
      <p className="text-6xl font-bold tabular-nums text-foreground/10">404</p>
      <h1 className="mt-4 text-lg font-semibold">Página no encontrada</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        La página que buscas no existe o fue movida.
      </p>
      <Button variant="outline" size="sm" className="mt-6" asChild>
        <Link href="/">
          <ArrowLeft className="mr-2 h-3.5 w-3.5" />
          Volver al inicio
        </Link>
      </Button>
    </div>
  )
}
