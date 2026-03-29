"use client"

import { ConstructionMap } from "@/components/map/construction-map"
import { SidebarPanel } from "@/components/map/sidebar-panel"
import { ReportButton } from "@/components/report/report-button"

export default function HomePage() {
  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <ConstructionMap />
      <SidebarPanel />
      <ReportButton />
    </main>
  )
}
