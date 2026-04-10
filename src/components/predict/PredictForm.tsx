import { useState } from 'react'
import { REAL_ESTATE_TYPES, DISTRICTS, HIDDEN_FIELDS } from '../../constants/enums'

export interface PredictFormValues {
  loaiNhaDat: number
  diaChi: number
  dienTich: number
  toaDox: number
  toaDoy: number
  matTien: number | null
  phongNgu: number | null
  soTang: number | null
}

interface Props {
  onSubmit: (values: PredictFormValues) => void
  loading: boolean
}

type Errors = Partial<Record<keyof PredictFormValues, string>>

export default function PredictForm({ onSubmit, loading }: Props) {
  const [loaiNhaDat, setLoaiNhaDat] = useState<number>(2)
  const [diaChi, setDiaChi] = useState<number>(18)
  const [dienTich, setDienTich] = useState<string>('80')
  const [toaDox, setToaDox] = useState<string>('10.73')
  const [toaDoy, setToaDoy] = useState<string>('106.72')
  const [matTien, setMatTien] = useState<string>('')
  const [phongNgu, setPhongNgu] = useState<string>('')
  const [soTang, setSoTang] = useState<string>('')
  const [errors, setErrors] = useState<Errors>({})

  const hiddenFields = HIDDEN_FIELDS[loaiNhaDat] ?? []
  const showMatTien = !hiddenFields.includes('mat_tien')
  const showPhongNgu = !hiddenFields.includes('phong_ngu')
  const showSoTang = !hiddenFields.includes('so_tang')

  function validate(): boolean {
    const errs: Errors = {}
    if (isNaN(Number(dienTich)) || Number(dienTich) < 15 || Number(dienTich) > 500) {
      errs.dienTich = 'Diện tích phải từ 15 đến 500 m²'
    }
    if (!toaDox || isNaN(Number(toaDox))) errs.toaDox = 'Vui lòng nhập vĩ độ'
    if (!toaDoy || isNaN(Number(toaDoy))) errs.toaDoy = 'Vui lòng nhập kinh độ'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      loaiNhaDat,
      diaChi,
      dienTich: Number(dienTich),
      toaDox: Number(toaDox),
      toaDoy: Number(toaDoy),
      matTien: showMatTien && matTien ? Number(matTien) : null,
      phongNgu: showPhongNgu && phongNgu ? Number(phongNgu) : null,
      soTang: showSoTang && soTang ? Number(soTang) : null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <h3 className="text-base font-semibold text-gray-800">Thông tin bất động sản</h3>

      {/* Group 1: Required */}
      <div className="space-y-4">
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Thông tin cơ bản
        </div>

        <div>
          <label className="form-label">Loại bất động sản *</label>
          <select
            className="input-field"
            value={loaiNhaDat}
            onChange={(e) => setLoaiNhaDat(Number(e.target.value))}
          >
            {REAL_ESTATE_TYPES.map((t) => (
              <option key={t.code} value={t.code}>{t.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label">Quận/Huyện *</label>
          <select
            className="input-field"
            value={diaChi}
            onChange={(e) => setDiaChi(Number(e.target.value))}
          >
            {DISTRICTS.map((d) => (
              <option key={d.code} value={d.code}>{d.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label">Diện tích (m²) *</label>
          <input
            type="number"
            className={`input-field ${errors.dienTich ? 'input-error' : ''}`}
            value={dienTich}
            onChange={(e) => setDienTich(e.target.value)}
            min={15}
            max={500}
            placeholder="80"
          />
          {errors.dienTich && (
            <p className="text-red-500 text-xs mt-1">{errors.dienTich}</p>
          )}
        </div>
      </div>

      {/* Group 2: Coordinates */}
      <div className="space-y-4">
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Tọa độ
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Vĩ độ (Lat) *</label>
            <input
              type="number"
              step="0.0001"
              className={`input-field ${errors.toaDox ? 'input-error' : ''}`}
              value={toaDox}
              onChange={(e) => setToaDox(e.target.value)}
              placeholder="10.73"
            />
            {errors.toaDox && (
              <p className="text-red-500 text-xs mt-1">{errors.toaDox}</p>
            )}
          </div>
          <div>
            <label className="form-label">Kinh độ (Lon) *</label>
            <input
              type="number"
              step="0.0001"
              className={`input-field ${errors.toaDoy ? 'input-error' : ''}`}
              value={toaDoy}
              onChange={(e) => setToaDoy(e.target.value)}
              placeholder="106.72"
            />
            {errors.toaDoy && (
              <p className="text-red-500 text-xs mt-1">{errors.toaDoy}</p>
            )}
          </div>
        </div>
      </div>

      {/* Group 3: Optional */}
      {(showMatTien || showPhongNgu || showSoTang) && (
        <div className="space-y-4">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Thông tin tuỳ chọn
          </div>

          {showMatTien && (
            <div>
              <label className="form-label">Mặt tiền (m)</label>
              <input
                type="number"
                className="input-field"
                value={matTien}
                onChange={(e) => setMatTien(e.target.value)}
                min={1}
                max={30}
                placeholder="5"
              />
            </div>
          )}

          {showPhongNgu && (
            <div>
              <label className="form-label">Số phòng ngủ</label>
              <input
                type="number"
                className="input-field"
                value={phongNgu}
                onChange={(e) => setPhongNgu(e.target.value)}
                min={1}
                max={10}
                placeholder="2"
              />
            </div>
          )}

          {showSoTang && (
            <div>
              <label className="form-label">Số tầng</label>
              <input
                type="number"
                className="input-field"
                value={soTang}
                onChange={(e) => setSoTang(e.target.value)}
                min={1}
                max={20}
                placeholder="3"
              />
            </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Đang dự đoán...
          </>
        ) : (
          '🔍 Dự đoán giá'
        )}
      </button>
    </form>
  )
}
