import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { endpoints } from '../../api/endpoints'
import { CardSkeleton } from '../common/LoadingSkeleton'
import EmptyState from '../common/EmptyState'
import { PROPERTY_TYPE_COLORS } from '../../constants/enums'

function shortDistrict(name: string) {
  return name
    .replace('quận ', 'Q.')
    .replace('huyện ', 'H.')
    .replace(/\b(\w)/, (c) => c.toUpperCase())
}

export default function DistrictHeatmap() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['eda-district-property-type'],
    queryFn: () => endpoints.eda.districtPropertyType().then((r) => r.data),
    retry: false,
  })

  const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set())

  if (isLoading) return <CardSkeleton />
  if (isError || !data) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-800 mb-2">Giá theo Quận × Loại BĐS</h3>
        <EmptyState showButton={false} />
      </div>
    )
  }

  // Collect all property types
  const allTypes = Array.from(new Set(data.data.map((d) => d.property_type)))
  const activeTypes = selectedTypes.size === 0 ? allTypes : [...selectedTypes]

  // Group by district
  const districtMap = new Map<string, Record<string, { price: number; count: number }>>()
  for (const row of data.data) {
    if (!districtMap.has(row.district)) districtMap.set(row.district, {})
    districtMap.get(row.district)![row.property_type] = {
      price: row.median_price,
      count: row.sample_count,
    }
  }

  const chartData = Array.from(districtMap.entries()).map(([district, types]) => ({
    district: shortDistrict(district),
    fullDistrict: district,
    ...Object.fromEntries(
      allTypes.map((t) => [t, types[t]?.price ?? null])
    ),
    counts: types,
  }))

  function toggleType(type: string) {
    setSelectedTypes((prev) => {
      const next = new Set(prev)
      if (next.has(type)) next.delete(type)
      else next.add(type)
      return next
    })
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-base font-semibold text-gray-800">
          Giá trung vị theo Quận × Loại BĐS
        </h3>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {allTypes.map((type) => {
          const color = PROPERTY_TYPE_COLORS[type] ?? '#6b7280'
          const active = selectedTypes.size === 0 || selectedTypes.has(type)
          return (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs border transition-opacity ${
                active ? 'opacity-100' : 'opacity-40'
              }`}
              style={{ borderColor: color, color }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {type.replace(/\b\w/g, (c) => c.toUpperCase())}
            </button>
          )
        })}
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={chartData}
          margin={{ top: 4, right: 8, bottom: 20, left: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="district"
            tick={{ fontSize: 10 }}
            angle={-40}
            textAnchor="end"
            interval={0}
          />
          <YAxis tick={{ fontSize: 11 }} width={45} />
          <Tooltip
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(value: any, name: any, props: any) => {
              const count = props?.payload?.counts?.[name]?.count
              return [
                `${Number(value).toFixed(1)} triệu/m²${count ? ` (${count} căn)` : ''}`,
                String(name).replace(/\b\w/g, (c: string) => c.toUpperCase()),
              ]
            }}
            labelFormatter={(label: unknown) => {
              const str = String(label ?? '')
              const item = chartData.find((d) => d.district === str)
              return item?.fullDistrict?.replace(/\b\w/g, (c: string) => c.toUpperCase()) ?? str
            }}
            contentStyle={{ fontSize: 11 }}
          />
          <Legend
            wrapperStyle={{ fontSize: 10, paddingTop: 4 }}
            formatter={(value: string) => value.replace(/\b\w/g, (c: string) => c.toUpperCase())}
          />
          {activeTypes.map((type) => (
            <Bar
              key={type}
              dataKey={type}
              fill={PROPERTY_TYPE_COLORS[type] ?? '#6b7280'}
              radius={[2, 2, 0, 0]}
              maxBarSize={14}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
