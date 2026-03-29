import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="flex h-screen">
      {/* Sidebar skeleton */}
      <div className="hidden w-[220px] border-r border-border bg-card md:block">
        <div className="flex h-12 items-center gap-2 px-3">
          <Skeleton className="h-7 w-7 rounded-md" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="space-y-1 px-2 pt-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-full rounded-md" />
          ))}
        </div>
      </div>

      {/* Content skeleton */}
      <div className="flex flex-1 flex-col">
        {/* Stats skeleton */}
        <div className="grid grid-cols-2 gap-px border-b border-border bg-border lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 bg-card px-4 py-3">
              <Skeleton className="h-8 w-8 rounded-md" />
              <div>
                <Skeleton className="h-3 w-20" />
                <Skeleton className="mt-1 h-4 w-12" />
              </div>
            </div>
          ))}
        </div>

        {/* Map area skeleton */}
        <div className="flex-1 bg-muted/30" />
      </div>
    </div>
  )
}
