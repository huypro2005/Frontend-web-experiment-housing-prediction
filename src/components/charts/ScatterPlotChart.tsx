import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { useScatterCache } from '../../hooks/useScatterCache'
import { CardSkeleton } from '../common/LoadingSkeleton'
import EmptyState from '../common/EmptyState'

// Jet colormap: 0 (blue) → 0.25 (cyan) → 0.5 (green) → 0.75 (yellow) → 1 (red)
function jetColor(t: number): string {
  const c = Math.max(0, Math.min(1, t))
  const r = Math.round(255 * Math.min(1, Math.max(0, 1.5 - Math.abs(4 * c - 3))))
  const g = Math.round(255 * Math.min(1, Math.max(0, 1.5 - Math.abs(4 * c - 2))))
  const b = Math.round(255 * Math.min(1, Math.max(0, 1.5 - Math.abs(4 * c - 1))))
  return `rgb(${r},${g},${b})`
}

// Scale area → dot radius (px), range 2–6
function areaToRadius(area: number, minArea: number, maxArea: number): number {
  const span = maxArea - minArea || 1
  return 2 + ((area - minArea) / span) * 4
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ payload: { lat: number; lon: number; area: number; price: number } }>
}

function CustomTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-white border border-gray-200 rounded shadow-md px-3 py-2 text-xs space-y-0.5">
      <div className="font-medium text-gray-700">
        ({d.lat.toFixed(4)}, {d.lon.toFixed(4)})
      </div>
      <div className="text-gray-500">Diện tích: <span className="text-gray-800 font-medium">{d.area} m²</span></div>
      <div className="text-gray-500">Giá/m²: <span className="text-gray-800 font-medium">{d.price.toFixed(1)} triệu</span></div>
    </div>
  )
}

interface ColorbarProps {
  min: number
  max: number
  height: number
}

function ColorbarSVG({ min, max, height }: ColorbarProps) {
  const barH = height - 20
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    t,
    value: Math.round(min + t * (max - min)),
    y: barH - t * barH,
  }))

  const gradientId = 'scatter-jet-gradient'

  return (
    <svg width={52} height={height} style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="1" x2="0" y2="0">
          {[0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1].map((t) => (
            <stop key={t} offset={`${t * 100}%`} stopColor={jetColor(t)} />
          ))}
        </linearGradient>
      </defs>

      {/* Bar */}
      <rect x={0} y={10} width={14} height={barH} fill={`url(#${gradientId})`} rx={2} />

      {/* Ticks */}
      {ticks.map(({ value, y }) => (
        <g key={value} transform={`translate(0, ${y + 10})`}>
          <line x1={14} x2={18} y1={0} y2={0} stroke="#9ca3af" strokeWidth={1} />
          <text x={20} y={4} fontSize={10} fill="#6b7280">{value}</text>
        </g>
      ))}

      {/* Label */}
      <text
        x={26}
        y={height / 2}
        fontSize={10}
        fill="#6b7280"
        textAnchor="middle"
        transform={`rotate(90, 26, ${height / 2})`}
      >
        giá/m²
      </text>
    </svg>
  )
}

export default function ScatterPlotChart() {
  const { points, loading, error } = useScatterCache()

  if (loading) return <CardSkeleton />
  if (error || points.length === 0) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-800 mb-2">Phân bố địa lý</h3>
        <EmptyState showButton={false} />
      </div>
    )
  }

  const prices = points.map((p) => p.price)
  const areas  = points.map((p) => p.area)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)
  const minArea  = Math.min(...areas)
  const maxArea  = Math.max(...areas)

  const chartData = points.map((p) => ({
    ...p,
    _color: jetColor((p.price - minPrice) / (maxPrice - minPrice || 1)),
    _r: areaToRadius(p.area, minArea, maxArea),
  }))

  const CHART_HEIGHT = 280

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-gray-800">Phân bố địa lý BĐS</h3>
        <span className="text-xs text-gray-400">{points.length} điểm</span>
      </div>

      <div className="flex gap-1">
        <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
          <ScatterChart margin={{ top: 8, right: 8, bottom: 24, left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="lat"
              type="number"
              name="tọa độ x"
              domain={['dataMin - 0.005', 'dataMax + 0.005']}
              tick={{ fontSize: 10 }}
              tickFormatter={(v) => v.toFixed(2)}
              label={{ value: 'tọa độ x', position: 'insideBottom', dy: 14, fontSize: 11, fill: '#6b7280' }}
            />
            <YAxis
              dataKey="lon"
              type="number"
              name="tọa độ y"
              domain={['dataMin - 0.005', 'dataMax + 0.005']}
              tick={{ fontSize: 10 }}
              tickFormatter={(v) => v.toFixed(2)}
              width={52}
              label={{ value: 'tọa độ y', angle: -90, position: 'insideLeft', dx: -2, fontSize: 11, fill: '#6b7280' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Scatter
              data={chartData}
              shape={(props: {
                cx?: number
                cy?: number
                payload?: { _color: string; _r: number }
              }) => (
                <circle
                  cx={props.cx}
                  cy={props.cy}
                  r={props.payload?._r ?? 4}
                  fill={props.payload?._color ?? '#3b82f6'}
                  opacity={0.75}
                  stroke="none"
                />
              )}
            />
          </ScatterChart>
        </ResponsiveContainer>

        {/* Colorbar */}
        <ColorbarSVG min={Math.round(minPrice)} max={Math.round(maxPrice)} height={CHART_HEIGHT - 16} />
      </div>

      {/* Size legend */}
      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 justify-end pr-14">
        <span className="font-medium text-gray-600">diện tích</span>
        {[
          { label: `${Math.round(minArea)} m²`, r: 2 },
          { label: `${Math.round((minArea + maxArea) / 2)} m²`, r: 4 },
          { label: `${Math.round(maxArea)} m²`, r: 6 },
        ].map(({ label, r }) => (
          <span key={label} className="flex items-center gap-1">
            <svg width={r * 2 + 2} height={r * 2 + 2}>
              <circle cx={r + 1} cy={r + 1} r={r} fill="#93c5fd" opacity={0.8} />
            </svg>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
