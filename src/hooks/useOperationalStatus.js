import { useEffect, useState } from 'react'
import { getOperationalStatus } from '../utils/cafeInfo.js'

export function useOperationalStatus(refreshIntervalMs = 60000) {
  const [status, setStatus] = useState(() => getOperationalStatus())

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setStatus(getOperationalStatus())
    }, refreshIntervalMs)

    return () => window.clearInterval(timerId)
  }, [refreshIntervalMs])

  return status
}
