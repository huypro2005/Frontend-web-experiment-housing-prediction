import { REAL_ESTATE_TYPES, DISTRICTS } from '../../constants/enums'

interface FormValues {
  loaiNhaDat: number
  diaChi: number
  dienTich: number
  toaDox: number
  toaDoy: number
  matTien?: number | null
  phongNgu?: number | null
  soTang?: number | null
}

interface Props {
  result: {
    predicted_price_per_m2: number | null
    predicted_total_price: number | null
  } | null
  formValues: FormValues | null
  loading: boolean
}

function formatPrice(value: number | null, unit: string) {
  if (value == null) return '—'
  if (value >= 1000) return `${(value / 1000).toFixed(2)} tỷ ${unit}`
  return `${value.toFixed(1)} triệu ${unit}`
}

export default function PredictResult({ result, formValues, loading }: Props) {
  if (loading) {
    return (
      <div className="card flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-500">Đang dự đoán...</span>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="card flex items-center justify-center h-64">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-3">🏠</div>
          <div className="text-sm">Nhập thông tin và nhấn <strong>Dự đoán</strong></div>
        </div>
      </div>
    )
  }

  if (result.predicted_price_per_m2 == null) {
    return (
      <div className="card border-yellow-300 bg-yellow-50">
        <div className="flex items-start gap-3">
          <div className="text-2xl">⚠️</div>
          <div>
            <h3 className="font-semibold text-yellow-800">Model chưa sẵn sàng</h3>
            <p className="text-sm text-yellow-700 mt-1">
              Hãy chạy retrain ít nhất 1 lần trước khi dự đoán.
            </p>
          </div>
        </div>
      </div>
    )
  }

  const typeName = REAL_ESTATE_TYPES.find((t) => t.code === formValues?.loaiNhaDat)?.label ?? ''
  const districtName = DISTRICTS.find((d) => d.code === formValues?.diaChi)?.label ?? ''

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-800 mb-4">Kết quả dự đoán</h3>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-4">
        <div className="text-xs text-blue-500 uppercase tracking-wide mb-1">Giá/m²</div>
        <div className="text-3xl font-bold text-blue-800">
          {result.predicted_price_per_m2.toFixed(1)}{' '}
          <span className="text-lg font-normal text-blue-600">triệu/m²</span>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4">
        <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Tổng giá ước tính</div>
        <div className="text-2xl font-bold text-gray-800">
          {formatPrice(result.predicted_total_price, 'VND')}
        </div>
      </div>

      {formValues && (
        <div className="text-sm text-gray-600 space-y-1 mb-4">
          <div className="font-medium text-gray-700 mb-2">Thông tin đã nhập:</div>
          <div>• {typeName}, {districtName}</div>
          <div>• Diện tích: {formValues.dienTich} m²</div>
          {formValues.phongNgu && <div>• Phòng ngủ: {formValues.phongNgu}</div>}
          {formValues.matTien && <div>• Mặt tiền: {formValues.matTien} m</div>}
          {formValues.soTang && <div>• Số tầng: {formValues.soTang}</div>}
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
        <span>⚠️</span>
        <span>Đây là ước tính tham khảo, không phải giá chính thức.</span>
      </div>
    </div>
  )
}
