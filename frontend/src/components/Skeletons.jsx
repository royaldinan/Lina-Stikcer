export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100">
      <div className="aspect-square rounded-xl shimmer" />
      <div className="mt-3 space-y-2">
        <div className="h-3 w-1/3 shimmer rounded" />
        <div className="h-4 w-3/4 shimmer rounded" />
        <div className="h-4 w-1/2 shimmer rounded" />
      </div>
    </div>
  )
}

export function CardGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => <CardSkeleton key={i} />)}
    </div>
  )
}
