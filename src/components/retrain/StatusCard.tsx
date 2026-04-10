import { type RetrainStatus } from '../../api/endpoints'
import ModelStatusBadge from '../common/ModelStatusBadge'
import RetrainButton from './RetrainButton'

interface Props {
  data: RetrainStatus | null
  loading: boolean
  onRetrainStarted: () => void
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function StatusCard({ data, loading, onRetrainStarted }: Props) {
  const lastRun = data?.last_run

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-800 mb-4">Trạng thái hệ thống</h3>
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <div className="text-xs text-gray-500 mb-1">Model hiện tại</div>
          <div className="font-medium text-gray-800">
            {lastRun
              ? `Run #${lastRun.id} — ${formatDate(lastRun.triggered_at)}`
              : 'Chưa có model'}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Trạng thái</div>
          <ModelStatusBadge data={data} loading={loading} />
        </div>
        {lastRun?.status === 'success' && (
          <>
            <div>
              <div className="text-xs text-gray-500 mb-1">Lần retrain gần nhất</div>
              <div className="text-sm text-green-700 font-medium">
                {lastRun.new_rows != null ? `+${lastRun.new_rows.toLocaleString()} dòng mới` : 'Thành công'}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Tự động retrain</div>
              <div className="text-sm text-gray-600">Mỗi 7 ngày</div>
            </div>
          </>
        )}
      </div>
      <RetrainButton onRetrainStarted={onRetrainStarted} />
    </div>
  )
}
