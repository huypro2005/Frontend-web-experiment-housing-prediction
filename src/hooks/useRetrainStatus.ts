import { useEffect, useRef, useState, useCallback } from 'react'
import { endpoints, type RetrainStatus } from '../api/endpoints'

export function useRetrainStatus(pollWhileRunning = true) {
  const [data, setData] = useState<RetrainStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchStatus = useCallback(async () => {
    try {
      const res = await endpoints.retrain.status()
      setData(res.data)
      setLoading(false)
      return res.data
    } catch {
      setLoading(false)
      return null
    }
  }, [])

  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const startPolling = useCallback(() => {
    stopPolling()
    intervalRef.current = setInterval(async () => {
      const status = await fetchStatus()
      if (status?.status === 'idle') {
        stopPolling()
      }
    }, 5000)
  }, [fetchStatus, stopPolling])

  useEffect(() => {
    fetchStatus().then((status) => {
      if (pollWhileRunning && status?.status === 'running') {
        startPolling()
      }
    })
    return stopPolling
  }, [fetchStatus, pollWhileRunning, startPolling, stopPolling])

  return { data, loading, refetch: fetchStatus, startPolling }
}
