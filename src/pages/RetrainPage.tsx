import { useQueryClient } from '@tanstack/react-query'
import { useRetrainStatus } from '../hooks/useRetrainStatus'
import StatusCard from '../components/retrain/StatusCard'
import MetricsTrendChart from '../components/charts/MetricsTrendChart'
import HistoryTable from '../components/retrain/HistoryTable'

export default function RetrainPage() {
  const queryClient = useQueryClient()
  const { data, loading, refetch, startPolling } = useRetrainStatus(true)

  function handleRetrainStarted() {
    // Start polling and refresh queries
    startPolling()
    refetch()
    queryClient.invalidateQueries({ queryKey: ['retrain-history'] })
    queryClient.invalidateQueries({ queryKey: ['metrics-trend'] })
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Quản lý Model</h1>
        <p className="text-sm text-gray-500 mt-1">
          Theo dõi trạng thái, kích hoạt retrain và xem lịch sử
        </p>
      </div>

      <div className="space-y-5 max-w-4xl">
        <StatusCard
          data={data}
          loading={loading}
          onRetrainStarted={handleRetrainStarted}
        />
        <MetricsTrendChart />
        <HistoryTable />
      </div>
    </div>
  )
}
