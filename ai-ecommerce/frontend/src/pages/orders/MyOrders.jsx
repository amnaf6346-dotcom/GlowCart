
import { useOrders } from '../../context/OrderContext'
import { useNavigate } from 'react-router-dom'
import './MyOrders.css'

function MyOrders() {
  const { orders, cancelOrder } = useOrders()
  const navigate = useNavigate()

  if (orders.length === 0) {
    return (
      <div className="my-orders">
        <h1>My Orders</h1>

        <div className="empty-orders">
          <h2>No orders yet!</h2>
          <p>Your orders will appear here.</p>

          <button onClick={() => navigate('/products')}>
            Start Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="my-orders">

      <h1>My Orders</h1>

      <div className="orders-list">

        {orders.map((order) => (
          <div className="order-card" key={order.id}>

            {/* Order Header */}
            <div className="order-card-header">

              <div>
                <span>ORDER PLACED</span>
                <p>{order.orderDate}</p>
              </div>

              <div>
                <span>ORDER ID</span>
                <p>#{order.id}</p>
              </div>

              <div className="order-status">
                <span>{order.status}</span>
              </div>

            </div>

            {/* Ordered Products */}
            <div className="order-card-body">

              {order.items.map((item) => (
                <div
                  className="order-item"
                  key={item.id}
                  onClick={() => navigate(`/products/${item.id}`)}
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate(`/products/${item.id}`)
                    }
                  }}
                >
                  <img src={item.image} alt={item.name} />

                  <div className="order-item-details">
                    <h3>{item.name}</h3>

                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{item.price}</p>
                    <p>
                      Subtotal: ₹{item.price * item.quantity}
                    </p>

                    <span>View Product →</span>
                  </div>

                </div>
              ))}

            </div>

            {/* Order Footer */}
            <div className="order-card-footer">

              <div className="order-payment-info">

                <span>Total Amount</span>
                <h3> ₹{order.totalAmount}</h3>

                <p>
                  <strong>Payment Method:</strong> {order.paymentMethod}
                </p>

                <p>
                  <strong>Payment Status:</strong>{' '}
                  {order.status === 'Cancelled'
                    ? 'Cancelled'
                    : order.paymentMethod === 'Cash on Delivery'
                      ? 'Pay on Delivery'
                      : 'Pending'}
                </p>

              </div>

              <div className="order-actions">

                <button
                  onClick={() =>
                    navigate('/order-details', {
                      state: { order }
                    })
                  }
                >
                  View Order Details
                </button>

                {order.status === 'Placed' && (
                  <button
                    className="cancel-order-btn"
                    onClick={() => {
                      const confirmCancel = window.confirm(
                        'Are you sure you want to cancel this order?'
                      )

                      if (confirmCancel) {
                        cancelOrder(order.id)
                      }
                    }}
                  >
                    Cancel Order
                  </button>
                )}

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default MyOrders
