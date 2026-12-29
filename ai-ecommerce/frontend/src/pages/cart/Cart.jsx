import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import './Cart.css'

function Cart() {
  const navigate = useNavigate()
  const { cartItems, setCartItems } = useCart()

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function removeItem(id) {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  function updateQuantity(id, amount) {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    )
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button onClick={() => updateQuantity(item.id, -1)}>
                  -
                </button>

                <span> {item.quantity} </span>

                <button onClick={() => updateQuantity(item.id, 1)}>
                  +
                </button>

                <button onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>Total: ₹{totalPrice}</h2>
          <button onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        </>
      )}
    </div>
  )
}

export default Cart
