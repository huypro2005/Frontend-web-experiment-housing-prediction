import { useNavigate } from 'react-router-dom'

interface Props {
  title?: string
  description?: string
  showButton?: boolean
}

export default function EmptyState({
  title = 'Chưa có dữ liệu phân tích',
  description = 'Hệ thống cần được retrain ít nhất 1 lần.',
  showButton = true,
}: Props) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm mb-6 max-w-sm">{description}</p>
      {showButton && (
        <button
          onClick={() => navigate('/admin/retrain')}
          className="btn-primary"
        >
          Đi đến Quản lý Model
        </button>
      )}
    </div>
  )
}
