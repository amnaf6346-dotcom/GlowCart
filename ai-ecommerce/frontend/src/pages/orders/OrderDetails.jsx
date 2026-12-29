
import { useLocation, useNavigate } from 'react-router-dom'
import './OrderDetails.css'

function OrderDetails() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const order = state?.order

  const trackingSteps = [
    'Placed', 
    'Shipped',
    'Out for Delivery',
    'Delivered'
  ]

  if (!order) {
    return (
      <div className="order-details">
        <h2>Order details not found</h2>
        <button onClick={() => navigate('/my-orders')}>
          Back to My Orders
        </button>
      </div>
    )
  }

  const currentStep = trackingSteps.indexOf(order.status)

  return (
    <div className="order-details">

      <h1>Order Details</h1>

      <div className="details-card">

        <h2>Order #{order.id}</h2>

        <p><strong>Order Date:</strong> {order.orderDate}</p>
        <p><strong>Status:</strong> {order.status}</p>

        {order.status === 'Cancelled' ? (
          <div className="cancelled-message">
            <h3>Order Cancelled</h3>
            <p>This order has been cancelled successfully.</p>
          </div>
        ) : (
          <div className="tracking-section">
            <h3>Order Tracking</h3>

            <div className="tracking-timeline">
              {trackingSteps.map((step, index) => (
                <div
                  className={`tracking-step ${
                    index <= currentStep ? 'completed' : ''
                  }`}
                  key={step}
                >
                  <div className="tracking-circle">
                    {index <= currentStep ? '✓' : index + 1}
                  </div>

                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <hr />

        <h3>Delivery Information</h3>

        <hr />

        <h3>Payment Information</h3>

        <p>
          <strong>Payment Method:</strong> {order.paymentMethod}
        </p>

        <p>
          <strong>Payment Status:</strong>{' '}
          {order.paymentMethod === 'Cash on Delivery'
            ? 'Pay on Delivery'
            : 'Pending'}
        </p>

        <p>{order.fullName}</p>
        <p>{order.phone}</p>
        <p>{order.email}</p>
        <p>{order.address}, {order.city} - {order.pinCode}</p>

        <hr />

        <h3>Ordered Products</h3>

        {order.items.map((item) => (
          <div className="details-product" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div>
              <h4>{item.name}</h4>
              <p>Quantity: {item.quantity}</p>
              <p>Price: ₹{item.price}</p>
              <p>Subtotal: ₹{item.price * item.quantity}</p>
            </div>
          </div>
        ))}

        <hr />

        <h2 className="details-total">
          Total Amount: ₹{order.totalAmount}
        </h2>

        <button onClick={() => navigate('/my-orders')}>
          Back to My Orders
        </button>

      </div>
    </div>
  )
}

export default OrderDetails
