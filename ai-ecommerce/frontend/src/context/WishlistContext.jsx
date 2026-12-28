
import { createContext, useContext, useState } from 'react'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([])

  function addToWishlist(product) {
    setWishlistItems((previousItems) => {
      const exists = previousItems.some(
        (item) => item.id === product.id
      )

      if (exists) {
        return previousItems
      }

      return [...previousItems, product]
    })
  }

  function removeFromWishlist(id) {
    setWishlistItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    )
  }

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}
