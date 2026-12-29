
import { useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import './OrderSuccess.css'

function OrderSuccess() {

  const location = useLocation()
  const navigate = useNavigate()
  const { clearCart } = useCart()

  const order = location.state?.order

  if (!order) {
    return (
      <div className="order-success-page">
        <h2>No order details found.</h2>
        <button onClick={() => navigate('/products')}>
          Continue Shopping
        </button>
      </div>
    )
  }

  function finishOrder() {
    clearCart()
    navigate('/products')
  }

  const paymentStatus =
    order.paymentMethod === 'Cash on Delivery'
      ? 'Pay on Delivery'
      : 'Pending'

  return (
    <div className="order-success-page">

      <div className="success-container">

        <div className="success-icon">
          ✓
        </div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with GlowCart.
          Your order has been received.
        </p>

        <div className="order-details">

          <h2>Order Details</h2>

          <p>
            <strong>Customer:</strong> {order.fullName}
          </p>

          <p>
            <strong>Email:</strong> {order.email}
          </p>

          <p>
            <strong>Phone:</strong> {order.phone}
          </p>

          <p>
            <strong>Address:</strong> {order.address}, {order.city}
          </p>

          <p>
            <strong>PIN Code:</strong> {order.pinCode}
          </p>

          <p>
            <strong>Order Date:</strong> {order.orderDate}
          </p>

          <p>
            <strong>Status:</strong> {order.status}
          </p>

          <hr />

          <div className="success-payment">

            <h3>Payment Information</h3>

            <p>
              <strong>Payment Method:</strong> {order.paymentMethod}
            </p>

            <p>
              <strong>Payment Status:</strong> {paymentStatus}
            </p>

          </div>

          <h3>Total Amount: ₹{order.totalAmount}</h3>

        </div>

        <button onClick={finishOrder}>
          Continue Shopping
        </button>

      </div>

    </div>
  )
}

export default OrderSuccess
