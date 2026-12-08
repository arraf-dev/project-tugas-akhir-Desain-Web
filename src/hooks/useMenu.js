import { useCallback, useEffect, useState } from 'react'
import { fetchMenu } from '../utils/menu.js'

export function useMenu() {
  const [state, setState] = useState({
    status: 'loading',
    menu: [],
    errorMessage: '',
  })
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => {
    setState({ status: 'loading', menu: [], errorMessage: '' })
    setAttempt(prev => prev + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const items = await fetchMenu(controller.signal)
        if (controller.signal.aborted) return
        setState({
          status: items.length === 0 ? 'empty' : 'success',
          menu: items,
          errorMessage: '',
        })
      } catch (error) {
        if (controller.signal.aborted) return
        setState({
          status: 'error',
          menu: [],
          errorMessage: error instanceof Error ? error.message : 'Katalog menu gagal dimuat.',
        })
      }
    }

    load()
    return () => controller.abort()
  }, [attempt])

  return {
    menu: state.menu,
    status: state.status,
    isLoading: state.status === 'loading',
    isError: state.status === 'error',
    isEmpty: state.status === 'empty',
    isSuccess: state.status === 'success',
    errorMessage: state.errorMessage,
    retry,
  }
}
