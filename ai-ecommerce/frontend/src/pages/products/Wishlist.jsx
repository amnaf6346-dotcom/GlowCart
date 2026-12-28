
import { useWishlist } from '../../context/WishlistContext'
import './Wishlist.css'

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist()

  return (
    <div className="wishlist-page">
      <h1>My Wishlist ❤️</h1>
      <p>Your favourite beauty products</p>

      {wishlistItems.length === 0 ? (
        <p className="empty-wishlist">
          Your wishlist is empty.
        </p>
      ) : (
        <div className="wishlist-list">
          {wishlistItems.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="wishlist-info">
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <h4>₹{product.price}</h4>

                <button onClick={() => removeFromWishlist(product.id)}>
                  Remove 
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist
