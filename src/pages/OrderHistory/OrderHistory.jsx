import React, { useEffect, useState } from 'react'
import './OrderHistory.css'
import toast from 'react-hot-toast'
import { latestOrders } from '../../Service/OrderService'

function OrderHistory() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await latestOrders()
        setOrders(response.data)
      } catch (error) {
        console.log(error)
        toast.error("Error while loading the orders")
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  // ✅ Safe items formatter
  const formatItems = (items = []) => {
    return items
      .map((item) => `${item.name} x ${item.quantity}`)
      .join(', ')
  }

  // ✅ Fixed date formatting
  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return new Date(dateString).toLocaleString('en-US', options)
  }

  // ✅ Loading UI
  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-light"></div>
      </div>
    )
  }

  // ✅ Empty state
  if (orders.length === 0) {
    return <div className="text-center py-4">No Orders Found</div>
  }

  return (
    <div className="orders-history-container">
      <h4 className="mb-2 text-light">Recent Orders</h4>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Order Id</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>

                <td>
                  {order.customerName} <br />
                  <small className="text-muted">
                    {order.phoneNumber}
                  </small>
                </td>

                <td>{formatItems(order.items)}</td>

                {/* ✅ Currency formatted */}
                <td>
                  {order.grandTotal.toLocaleString('en-US', {
                    style: 'currency',
                    currency: 'USD'
                  })}
                </td>

                <td>{order.paymentMethod}</td>

                {/* ✅ Fixed badge */}
                <td>
                  <span
                    className={`badge ${
                      order.paymentDetails?.status === 'COMPLETED'
                        ? 'bg-success'
                        : 'bg-warning text-dark'
                    }`}
                  >
                    {order.paymentDetails?.status || 'Pending'}
                  </span>
                </td>

                <td>{formatDate(order.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default OrderHistory 