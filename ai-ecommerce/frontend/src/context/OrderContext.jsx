
import { createContext, useContext, useState } from 'react'

const OrderContext = createContext()

export function OrderProvider({ children }) {

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('orders')
    return savedOrders ? JSON.parse(savedOrders) : []
  })

  function addOrder(order) {
    setOrders((previousOrders) => {
      const updatedOrders = [
        ...previousOrders,
        {
          ...order,
          id: Date.now()
        }
      ]

      localStorage.setItem('orders', JSON.stringify(updatedOrders))

      return updatedOrders
    })
  }

  function cancelOrder(orderId) {
    setOrders((previousOrders) => {
      const updatedOrders = previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: 'Cancelled' }
          : order
      )

      localStorage.setItem('orders', JSON.stringify(updatedOrders))

      return updatedOrders
    })
  }

  return (
    <OrderContext.Provider
      value={{ orders, addOrder, cancelOrder }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export function useOrders() {
  return useContext(OrderContext)
}
