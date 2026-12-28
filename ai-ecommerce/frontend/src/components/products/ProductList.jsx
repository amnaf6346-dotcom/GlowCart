
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ProductList.css'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import products from '../../data/products'

function ProductList() {
  const [searchTerm, setSearchTerm] = useState('')

  const { addToCart } = useCart()
  const { addToWishlist, wishlistItems } = useWishlist()
  const navigate = useNavigate()

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <section className="products">
      <h2>Best Sellers</h2>
      <p>Discover our popular beauty products</p>

      <input
        type="text"
        placeholder="Search beauty products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="product-search"
      />

      <div className="product-list">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => {
            const isWishlisted = wishlistItems.some(
              (item) => item.id === product.id
            )

            return (
              <div
                className="product-card"
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <img src={product.image} alt={product.name} />

                <div className="product-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <h4>₹{product.price}</h4>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      addToCart(product)
                    }}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="wishlist-button"
                    onClick={(e) => {
                      e.stopPropagation()
                      addToWishlist(product)
                    }}
                  >
                    {isWishlisted ? '❤️ Added' : '🤍 Wishlist'}
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export default ProductList
