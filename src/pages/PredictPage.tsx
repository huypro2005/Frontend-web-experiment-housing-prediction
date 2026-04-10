import { useState } from 'react'
import PredictForm, { type PredictFormValues } from '../components/predict/PredictForm'
import PredictResult from '../components/predict/PredictResult'
import { endpoints, type PredictResponse } from '../api/endpoints'

export default function PredictPage() {
  const [result, setResult] = useState<PredictResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [lastValues, setLastValues] = useState<PredictFormValues | null>(null)

  async function handleSubmit(values: PredictFormValues) {
    setLoading(true)
    setLastValues(values)
    try {
      const res = await endpoints.predict({
        'loại nhà đất': values.loaiNhaDat,
        'địa chỉ': values.diaChi,
        'diện tích': values.dienTich,
        'tọa độ x': values.toaDox,
        'tọa độ y': values.toaDoy,
        'mặt tiền': values.matTien,
        'phòng ngủ': values.phongNgu,
        'số tầng': values.soTang,
      })
      setResult(res.data)
    } catch {
      setResult({ predicted_price_per_m2: null, predicted_total_price: null })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dự đoán giá Bất động sản</h1>
        <p className="text-sm text-gray-500 mt-1">
          Nhập thông tin để nhận ước tính giá/m² và tổng giá
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
        <PredictForm onSubmit={handleSubmit} loading={loading} />
        <PredictResult result={result} formValues={lastValues} loading={loading} />
      </div>
    </div>
  )
}
