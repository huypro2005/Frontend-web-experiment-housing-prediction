import { useState } from 'react'
import { endpoints } from '../../api/endpoints'
import { useRetrainStatus } from '../../hooks/useRetrainStatus'

interface Props {
  onRetrainStarted: () => void
}

export default function RetrainButton({ onRetrainStarted }: Props) {
  const { data } = useRetrainStatus(false)
  const [triggering, setTriggering] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isRunning = data?.status === 'running'

  async function handleTrigger() {
    setError(null)
    setTriggering(true)
    try {
      await endpoints.retrain.trigger()
      onRetrainStarted()
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosErr = err as { response?: { status?: number; data?: { detail?: string } } }
        if (axiosErr.response?.status === 409) {
          setError('Retrain đang chạy, vui lòng chờ.')
        } else {
          setError('Lỗi kích hoạt retrain. Thử lại sau.')
        }
      } else {
        setError('Lỗi kích hoạt retrain. Thử lại sau.')
      }
    } finally {
      setTriggering(false)
    }
  }

  return (
    <div>
      <button
        onClick={handleTrigger}
        disabled={isRunning || triggering}
        className="btn-primary flex items-center gap-2"
      >
        {isRunning || triggering ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Đang retrain...
          </>
        ) : (
          <>
            ▶ Kích hoạt Retrain
          </>
        )}
      </button>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  )
}
