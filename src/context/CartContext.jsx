import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartContextValue.js'
import { DEFAULT_TABLES, generateOrderCode, generateQueueNumber } from '../utils/cafeInfo.js'
import { STORAGE_KEYS, readStorage, removeStorage, writeStorage } from '../utils/storage.js'

function buildCartKey(menuId, variant) {
  return variant ? `${menuId}::${variant}` : String(menuId)
}

function loadInitialCart() {
  const saved = readStorage(STORAGE_KEYS.CART, [])
  return Array.isArray(saved) ? saved : []
}

function loadInitialOrder() {
  const saved = readStorage(STORAGE_KEYS.ACTIVE_ORDER, null)
  return saved && typeof saved === 'object' && saved.orderCode ? saved : null
}

function buildInitialTables(activeOrder) {
  if (!activeOrder?.tableLabel) return DEFAULT_TABLES
  return DEFAULT_TABLES.map(table =>
    table.label === activeOrder.tableLabel ? { ...table, status: 'occupied' } : table,
  )
}

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadInitialCart)
  const [activeOrder, setActiveOrder] = useState(loadInitialOrder)
  const [tablesData, setTablesData] = useState(() => buildInitialTables(loadInitialOrder()))

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cartItems)
  }, [cartItems])

  useEffect(() => {
    if (activeOrder) {
      writeStorage(STORAGE_KEYS.ACTIVE_ORDER, activeOrder)
    } else {
      removeStorage(STORAGE_KEYS.ACTIVE_ORDER)
    }
  }, [activeOrder])

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  )

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems],
  )

  const onAddToCart = useCallback((item, variant = '', note = '') => {
    if (!item?.id) return
    const normalizedVariant = String(variant ?? '').trim()
    const normalizedNote = String(note ?? '').trim()
    const cartKey = buildCartKey(item.id, normalizedVariant)

    setCartItems(prev => {
      const existingIndex = prev.findIndex(entry => entry.cartKey === cartKey)
      if (existingIndex >= 0) {
        return prev.map((entry, index) => {
          if (index !== existingIndex) return entry
          return {
            ...entry,
            qty: entry.qty + 1,
            note: normalizedNote || entry.note,
          }
        })
      }

      return [
        ...prev,
        {
          cartKey,
          menuId: item.id,
          name: item.name,
          category: item.category,
          price: item.price,
          image: item.image,
          variant: normalizedVariant,
          note: normalizedNote,
          qty: 1,
        },
      ]
    })
  }, [])

  const onUpdateQty = useCallback((cartKey, delta) => {
    setCartItems(prev =>
      prev
        .map(item => (item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item))
        .filter(item => item.qty > 0),
    )
  }, [])

  const onUpdateNote = useCallback((cartKey, newNote) => {
    setCartItems(prev =>
      prev.map(item => (item.cartKey === cartKey ? { ...item, note: newNote } : item)),
    )
  }, [])

  const onClearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const onSubmitOrder = useCallback(
    orderPayload => {
      const { customerName, area, tableId, paymentMethod } = orderPayload
      const selectedTable = tablesData.find(table => table.id === tableId)
      const tableLabel = area === 'pickup' ? 'Pick-up Kasir' : selectedTable?.label ?? '-'

      const newOrder = {
        orderCode: generateOrderCode(),
        queueNumber: generateQueueNumber(),
        customerName: String(customerName ?? '').trim(),
        area,
        tableLabel,
        paymentMethod,
        items: cartItems.map(item => ({ ...item })),
        totalPrice,
        createdAt: new Date().toISOString(),
        statusStep: 1,
      }

      if (area !== 'pickup' && selectedTable) {
        setTablesData(prev =>
          prev.map(table =>
            table.id === selectedTable.id ? { ...table, status: 'occupied' } : table,
          ),
        )
      }

      setActiveOrder(newOrder)
      setCartItems([])
      return newOrder
    },
    [cartItems, tablesData, totalPrice],
  )

  const setOrderStatusStep = useCallback(step => {
    const clamped = Math.max(1, Math.min(3, Number(step) || 1))
    setActiveOrder(prev => (prev ? { ...prev, statusStep: clamped } : prev))
  }, [])

  const clearActiveOrder = useCallback(() => {
    setActiveOrder(null)
  }, [])

  const value = useMemo(
    () => ({
      cartItems,
      totalItems,
      totalPrice,
      tablesData,
      activeOrder,
      onAddToCart,
      onUpdateQty,
      onUpdateNote,
      onClearCart,
      onSubmitOrder,
      setOrderStatusStep,
      clearActiveOrder,
    }),
    [
      cartItems,
      totalItems,
      totalPrice,
      tablesData,
      activeOrder,
      onAddToCart,
      onUpdateQty,
      onUpdateNote,
      onClearCart,
      onSubmitOrder,
      setOrderStatusStep,
      clearActiveOrder,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
