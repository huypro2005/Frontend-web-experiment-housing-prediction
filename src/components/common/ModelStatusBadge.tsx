import { type RetrainStatus } from '../../api/endpoints'

interface Props {
  data: RetrainStatus | null
  loading?: boolean
}

export default function ModelStatusBadge({ data, loading }: Props) {
  if (loading) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
        <span className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" />
        Đang tải...
      </span>
    )
  }

  if (!data || !data.last_run) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
        <span className="w-2 h-2 rounded-full bg-red-500" />
        Chưa có model
      </span>
    )
  }

  if (data.status === 'running') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
        <span className="w-2 h-2 rounded-full bg-yellow-500 animate-ping" />
        Đang retrain...
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
      <span className="w-2 h-2 rounded-full bg-green-500" />
      Sẵn sàng
    </span>
  )
}
