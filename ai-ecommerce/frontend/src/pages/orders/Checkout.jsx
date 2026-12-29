
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'
import { useOrders } from '../../context/OrderContext'
import './Checkout.css'

function Checkout() {
  const { addOrder } = useOrders()
  const { cartItems } = useCart()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pinCode: '',
    paymentMethod: 'Cash on Delivery'
  })

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function handleChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const order = {
      ...formData,
      items: cartItems,
      totalAmount: totalPrice,
      orderDate: new Date().toLocaleString(),
      status: 'Placed'
    }

    addOrder(order)

    navigate('/order-success', { state: { order } })
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <h2>Your cart is empty.</h2>

        <button onClick={() => navigate('/products')}>
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>

      <div className="checkout-container">

        {/* Order Summary */}
        <div className="checkout-summary">

          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="checkout-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Subtotal: ₹{item.price * item.quantity}</p>
              </div>

            </div>
          ))}

          <h2>Total Amount: ₹{totalPrice}</h2>

        </div>

        {/* Shipping and Payment */}
        <div className="shipping-details">

          <h2>Shipping Details</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <textarea
                name="address"
                placeholder="Enter your complete address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                placeholder="Enter your city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>PIN Code</label>
              <input
                type="text"
                name="pinCode"
                placeholder="Enter PIN code"
                pattern="[0-9]{6}"
                maxLength="6"
                value={formData.pinCode}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="payment-section">

              <h2>Payment Method</h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Cash on Delivery"
                  checked={formData.paymentMethod === 'Cash on Delivery'}
                  onChange={handleChange}
                />
                <span>Cash on Delivery</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="UPI"
                  checked={formData.paymentMethod === 'UPI'}
                  onChange={handleChange}
                />
                <span>UPI</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Credit / Debit Card"
                  checked={formData.paymentMethod === 'Credit / Debit Card'}
                  onChange={handleChange}
                />
                <span>Credit / Debit Card</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Net Banking"
                  checked={formData.paymentMethod === 'Net Banking'}
                  onChange={handleChange}
                />
                <span>Net Banking</span>
              </label>

              <div className="payment-instructions">

                {formData.paymentMethod === 'Cash on Delivery' && (
                  <p>Pay for your order when it arrives at your doorstep.</p>
                )}

                {formData.paymentMethod === 'UPI' && (
                  <p>You will be able to pay using a UPI payment gateway in the integrated version.</p>
                )}

                {formData.paymentMethod === 'Credit / Debit Card' && (
                  <p>Card payments will be handled securely through a payment gateway.</p>
                )}

                {formData.paymentMethod === 'Net Banking' && (
                  <p>You will be redirected to your bank through a payment gateway in the integrated version.</p>
                )}

              </div>

            </div>

            <button type="submit">
              Place Order
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Checkout
