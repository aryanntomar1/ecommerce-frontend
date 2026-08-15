import { useEffect, useState } from 'react';
import { getCart, updateCartItem, removeCartItem } from '../api/cartApi';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../api/orderApi';
const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
};

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCart = async () => {
    try {
      const data = await getCart();
      setItems(data);
    } catch (err) {
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);
const navigate = useNavigate();
const [placing, setPlacing] = useState(false);

const handlePlaceOrder = async () => {
  setPlacing(true);
  try {
    const order = await placeOrder();
    navigate(`/orders/${order.id}`);
  } catch (err) {
    alert(err.response?.data?.message || 'Failed to place order. Check stock availability.');
  } finally {
    setPlacing(false);
  }
};
  const handleQuantityChange = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateCartItem(cartItemId, newQuantity);
    fetchCart();
  };

  const handleRemove = async (cartItemId) => {
    await removeCartItem(cartItemId);
    fetchCart();
  };

  const total = items.reduce((sum, item) => sum + item.subtotal, 0);

  if (loading) return <p>Loading cart...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto' }}>
      <h1>Your Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #eee',
              padding: '12px 0'
            }}>
              <div>
                <p style={{ fontWeight: 'bold', margin: 0 }}>{item.productName}</p>
                <p style={{ margin: 0, color: '#666' }}>{formatINR(item.price)} each</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                <span style={{ minWidth: '80px', textAlign: 'right' }}>{formatINR(item.subtotal)}</span>
                <button onClick={() => handleRemove(item.id)} style={{ color: 'red' }}>Remove</button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: '16px', textAlign: 'right', fontSize: '18px', fontWeight: 'bold' }}>
            Total: {formatINR(total)}
            <button onClick={handlePlaceOrder} disabled={placing} style={{ marginTop: '12px', width: '100%', padding: '10px' }}>
              {placing ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;