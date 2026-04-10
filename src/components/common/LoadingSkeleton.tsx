interface Props {
  height?: string
  className?: string
}

export default function LoadingSkeleton({ height = 'h-48', className = '' }: Props) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded-lg ${height} ${className}`} />
  )
}

export function CardSkeleton() {
  return (
    <div className="card animate-pulse">
      <div className="h-5 bg-gray-200 rounded w-1/3 mb-4" />
      <div className="h-48 bg-gray-200 rounded" />
    </div>
  )
}
