import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import PriceDistributionChart from '../components/charts/PriceDistributionChart'
import FeatureImportanceChart from '../components/charts/FeatureImportanceChart'
import ScatterPlotChart from '../components/charts/ScatterPlotChart'
import DistrictHeatmap from '../components/charts/DistrictHeatmap'
import { endpoints } from '../api/endpoints'

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { data: statusData } = useQuery({
    queryKey: ['retrain-status-dashboard'],
    queryFn: () => endpoints.retrain.status().then((r) => r.data),
  })

  const lastUpdated = statusData?.last_run?.triggered_at

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard Phân tích BĐS TP.HCM
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {lastUpdated
            ? `Cập nhật lần cuối: ${formatDateTime(lastUpdated)}`
            : 'Chưa có dữ liệu'}
        </p>
      </div>

      {/* No model banner */}
      {statusData && !statusData.last_run && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <div className="font-medium text-amber-800">Hệ thống chưa có model</div>
              <div className="text-sm text-amber-700">
                Vui lòng chạy retrain ít nhất 1 lần để xem dữ liệu phân tích.
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate('/admin/retrain')}
            className="btn-primary text-sm flex-shrink-0"
          >
            Đi đến Quản lý Model
          </button>
        </div>
      )}

      {/* Running banner */}
      {statusData?.status === 'running' && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <span className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-blue-700 font-medium">
            Đang retrain model... Dữ liệu sẽ được cập nhật sau khi hoàn thành.
          </span>
        </div>
      )}

      {/* Charts grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <PriceDistributionChart />
        <FeatureImportanceChart />
        <ScatterPlotChart />
        <DistrictHeatmap />
      </div>
    </div>
  )
}
