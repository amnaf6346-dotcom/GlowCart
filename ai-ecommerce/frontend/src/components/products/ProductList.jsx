
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ProductList.css'

import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import products from '../../data/products'

function ProductList() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const { addToCart } = useCart()
  const { addToWishlist, wishlistItems } = useWishlist()
  const navigate = useNavigate()

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <section className="products">
      <h2>Best Sellers</h2>
      <p>Discover our popular beauty products</p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search beauty products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="product-search"
      />

      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="category-filter"
      >
        <option value="All">All Categories</option>
        <option value="Skincare">Skincare</option>
        <option value="Makeup">Makeup</option>
        <option value="Haircare">Haircare</option>
        <option value="Body Care">Body Care</option>
        <option value="Beauty Tools">Beauty Tools</option>
      </select>

      {/* Product Cards */}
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
