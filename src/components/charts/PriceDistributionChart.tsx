import { useQuery } from '@tanstack/react-query'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'
import { endpoints } from '../../api/endpoints'
import { CardSkeleton } from '../common/LoadingSkeleton'
import EmptyState from '../common/EmptyState'

const COLORS = [
  '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#7c3aed',
]

export default function PriceDistributionChart() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['eda-price-distribution'],
    queryFn: () => endpoints.eda.priceDistribution().then((r) => r.data),
    retry: false,
  })

  if (isLoading) return <CardSkeleton />
  if (isError || !data) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-800 mb-2">Phân phối giá/m²</h3>
        <EmptyState showButton={false} />
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-800 mb-4">
        Phân phối giá/m² <span className="text-gray-400 font-normal text-sm">(triệu VND/m²)</span>
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data.bins} margin={{ top: 4, right: 8, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} width={50} />
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(value: any, _name: any, props: any) =>
              [`${Number(value).toLocaleString()} căn`, `Giá ${props?.payload?.label} triệu/m²`]
            }
            contentStyle={{ fontSize: 12 }}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.bins.map((_entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
