import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
};

function OrderDetail() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      const response = await axiosInstance.get(`/orders/${orderId}`);
      setOrder(response.data);
      setLoading(false);
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <p>Loading order...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto' }}>
      <h1>Order #{order.id}</h1>
      <p>Status: <strong>{order.status}</strong></p>
      <p>Placed on: {new Date(order.createdAt).toLocaleString()}</p>
      <hr />
      {order.items.map((item, idx) => (
        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
          <span>{item.productName} × {item.quantity}</span>
          <span>{formatINR(item.subtotal)}</span>
        </div>
      ))}
      <hr />
      <div style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '18px' }}>
        Total: {formatINR(order.totalAmount)}
      </div>
    </div>
  );
}

export default OrderDetail;