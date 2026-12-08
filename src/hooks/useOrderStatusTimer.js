import { useCallback, useEffect } from 'react'
import { useCart } from './useCart.js'

export function useOrderStatusTimer(stepIntervalMs = 8000) {
  const { activeOrder, setOrderStatusStep } = useCart()
  const currentStep = activeOrder?.statusStep ?? 1
  const orderCode = activeOrder?.orderCode ?? ''

  useEffect(() => {
    if (!orderCode || currentStep >= 3) return undefined

    const timerId = window.setTimeout(() => {
      setOrderStatusStep(currentStep + 1)
    }, stepIntervalMs)

    return () => window.clearTimeout(timerId)
  }, [orderCode, currentStep, stepIntervalMs, setOrderStatusStep])

  const onPrintReceipt = useCallback(() => {
    window.print()
  }, [])

  return {
    activeOrder,
    currentStep,
    setOrderStatusStep,
    onPrintReceipt,
  }
}
