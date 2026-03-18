import { createContext, useContext, useState } from 'react'


const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  function addToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.nome === product.nome)

      if (exists) {
        return prev.map((item) =>
          item.nome === product.nome
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }


      return [...prev, { ...product, quantidade: 1 }]
    })
  }

  function getTotal() {
    return cart.reduce((total, item) => {
      const price = Number(item.preco.replace('R$', '').replace(',', '.'))
      return total + price * item.quantidade
    }, 0)
  }

  function increase(item) {
    setCart((prev) =>
      prev.map((p) =>
        p.nome === item.nome ? { ...p, quantidade: p.quantidade + 1 } : p
      )
    )
  }

  function decrease(item) {
    setCart((prev) =>
      prev
        .map((p) =>
          p.nome === item.nome ? { ...p, quantidade: p.quantidade - 1 } : p
        )
        .filter((p) => p.quantidade > 0)
    )
  }

  function removeItem(item) {
    setCart((prev) => prev.filter((p) => p.nome !== item.nome))
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, getTotal, increase, decrease, removeItem }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
