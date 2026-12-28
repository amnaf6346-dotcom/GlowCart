
import { useParams } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import products from '../../data/products'
import './ProductDetails.css'

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { addToWishlist, wishlistItems } = useWishlist()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  if (!product) {
    return <h2>Product not found.</h2>
  }

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  )

  return (
    <div className="product-details">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-info">
        <p>{product.category}</p>
        <h1>{product.name}</h1>
        <h2>₹{product.price}</h2>
        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <button
          onClick={() => addToWishlist(product)}
          className="details-wishlist"
        >
          {isWishlisted ? '❤️ Added' : '🤍 Add to Wishlist'}
        </button>
      </div>
    </div>
  )
}

export default ProductDetails