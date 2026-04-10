import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { endpoints } from '../../api/endpoints'

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function formatDuration(sec: number | null) {
  if (sec == null) return '—'
  const m = Math.floor(sec / 60)
  const s = Math.round(sec % 60)
  return `${m}m ${s}s`
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { cls: string; label: string }> = {
    success: { cls: 'bg-green-100 text-green-700', label: '✅ Thành công' },
    failed:  { cls: 'bg-red-100 text-red-700',     label: '❌ Thất bại' },
    skipped: { cls: 'bg-gray-100 text-gray-600',   label: '⏭ Bỏ qua' },
    running: { cls: 'bg-yellow-100 text-yellow-700 animate-pulse', label: '🔄 Đang chạy' },
  }
  const s = map[status] ?? { cls: 'bg-gray-100 text-gray-600', label: status }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${s.cls}`}>
      {s.label}
    </span>
  )
}

export default function HistoryTable() {
  const [page, setPage] = useState(1)
  const pageSize = 10

  const { data, isLoading } = useQuery({
    queryKey: ['retrain-history', page],
    queryFn: () => endpoints.retrain.history(page, pageSize).then((r) => r.data),
  })

  const totalPages = data ? Math.ceil(data.total / pageSize) : 1

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-800 mb-4">Lịch sử Retrain</h3>
      {isLoading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded" />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 border-b border-gray-200">
                  <th className="pb-2 pr-4 font-medium">#</th>
                  <th className="pb-2 pr-4 font-medium">Thời gian</th>
                  <th className="pb-2 pr-4 font-medium">Trạng thái</th>
                  <th className="pb-2 pr-4 font-medium">Dòng mới</th>
                  <th className="pb-2 pr-4 font-medium">Thời gian chạy</th>
                  <th className="pb-2 pr-4 font-medium">RMSE</th>
                  <th className="pb-2 font-medium">Model thay?</th>
                </tr>
              </thead>
              <tbody>
                {data?.items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-2.5 pr-4 text-gray-500">#{item.id}</td>
                    <td className="py-2.5 pr-4 text-gray-700 whitespace-nowrap">
                      {formatDate(item.triggered_at)}
                    </td>
                    <td className="py-2.5 pr-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="py-2.5 pr-4 text-gray-700">
                      {item.new_rows != null ? `+${item.new_rows.toLocaleString()}` : '—'}
                    </td>
                    <td className="py-2.5 pr-4 text-gray-700">
                      {formatDuration(item.duration_sec)}
                    </td>
                    <td className="py-2.5 pr-4 text-gray-700">
                      {item.metrics?.rmse?.toFixed(3) ?? '—'}
                    </td>
                    <td className="py-2.5 text-gray-700">
                      {item.model_replaced == null ? '—' : item.model_replaced ? '✅ Có' : '❌ Không'}
                    </td>
                  </tr>
                ))}
                {data?.items.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400 text-sm">
                      Chưa có lịch sử retrain
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary px-3 py-1 text-sm"
              >
                ‹ Trước
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1 text-sm rounded-lg ${
                    p === page
                      ? 'bg-blue-800 text-white'
                      : 'btn-secondary'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-secondary px-3 py-1 text-sm"
              >
                Sau ›
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
