import { useQuery } from '@tanstack/react-query'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'
import { endpoints } from '../../api/endpoints'
import { CardSkeleton } from '../common/LoadingSkeleton'
import EmptyState from '../common/EmptyState'

export default function FeatureImportanceChart() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['feature-importance'],
    queryFn: () => endpoints.featureImportance().then((r) => r.data),
    retry: false,
  })

  if (isLoading) return <CardSkeleton />
  if (isError || !data) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-800 mb-2">Feature Importance</h3>
        <EmptyState showButton={false} />
      </div>
    )
  }

  const chartData = [...data.features].sort((a, b) => b.importance - a.importance)

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-800 mb-4">
        Mức độ ảnh hưởng của các đặc trưng
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 4, right: 40, bottom: 4, left: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 1]}
            tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
            tick={{ fontSize: 11 }}
          />
          <YAxis
            dataKey="name"
            type="category"
            width={110}
            tick={{ fontSize: 11 }}
          />
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(value: any) => [`${(Number(value) * 100).toFixed(1)}%`, 'Mức ảnh hưởng']}
            contentStyle={{ fontSize: 12 }}
          />
          <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={`hsl(220, ${60 + entry.importance * 40}%, ${65 - entry.importance * 30}%)`}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
