import { useQuery } from '@tanstack/react-query'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, ScatterChart, Scatter,
} from 'recharts'
import { endpoints } from '../../api/endpoints'
import { CardSkeleton } from '../common/LoadingSkeleton'

function formatDate(iso: string) {
  const d = new Date(iso)
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getFullYear()).slice(-2)}`
}

export default function MetricsTrendChart() {
  const { data, isLoading } = useQuery({
    queryKey: ['metrics-trend'],
    queryFn: () => endpoints.retrain.metricsTrend().then((r) => r.data),
    retry: false,
  })

  if (isLoading) return <CardSkeleton />
  if (!data || data.runs.length === 0) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-800 mb-2">Xu hướng Metrics</h3>
        <div className="text-sm text-gray-400 py-8 text-center">Chưa có dữ liệu</div>
      </div>
    )
  }

  const chartData = data.runs.map((r) => ({
    ...r,
    dateStr: formatDate(r.date),
  }))

  if (chartData.length === 1) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-800 mb-4">Xu hướng Metrics</h3>
        <ResponsiveContainer width="100%" height={220}>
          <ScatterChart margin={{ top: 4, right: 20, bottom: 4, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="dateStr" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ fontSize: 12 }} />
            <Scatter data={chartData} dataKey="rmse" fill="#ef4444" name="RMSE" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-800 mb-4">Xu hướng Metrics</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData} margin={{ top: 4, right: 20, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="dateStr" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(value: any, name: any) => [Number(value).toFixed(4), String(name).toUpperCase()]}
            contentStyle={{ fontSize: 12 }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="rmse" stroke="#ef4444" name="RMSE" dot={false} strokeWidth={2} />
          <Line type="monotone" dataKey="mae"  stroke="#f97316" name="MAE"  dot={false} strokeWidth={2} />
          <Line type="monotone" dataKey="r2"   stroke="#22c55e" name="R²"   dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
