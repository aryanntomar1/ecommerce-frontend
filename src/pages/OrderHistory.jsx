import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrderHistory } from '../api/orderApi';

const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
};

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const data = await getOrderHistory();
      setOrders(data);
      setLoading(false);
    };
    fetchOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto' }}>
      <h1>Your Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <Link key={order.id} to={`/orders/${order.id}`} style={{ textDecoration: 'none', color: '#000' }}>
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '12px', marginBottom: '12px' }}>
              <p>Order #{order.id} — <strong>{order.status}</strong></p>
              <p>{new Date(order.createdAt).toLocaleDateString()}</p>
              <p>{formatINR(order.totalAmount)}</p>
            </div>
          </Link>
        ))
      )}
    </div>
  );
}

export default OrderHistory;