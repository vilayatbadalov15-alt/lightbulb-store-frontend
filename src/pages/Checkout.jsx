import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createOrder } from '../store/ordersSlice';
import { clearCart } from '../store/cartSlice';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const { status, error } = useSelector(state => state.orders);
  
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });

  // Перенаправляем в корзину только если она пуста И мы не в процессе оформления
  useEffect(() => {
    if (cart.length === 0 && status === 'idle') {
      navigate('/cart', { replace: true });
    }
  }, [cart, status, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderData = {
      customer_name: form.name,
      customer_phone: form.phone,
      customer_email: form.email,
      delivery_address: form.address,
      items: cart.map(i => ({ product_id: i.id, quantity: i.qty }))
    };

    const resultAction = await dispatch(createOrder(orderData));
    
    if (createOrder.fulfilled.match(resultAction)) {
      dispatch(clearCart());
      navigate('/success', { replace: true });
    }
  };

  if (status === 'loading') {
    return (
      <div className="container checkout-page" style={{textAlign:'center', padding:'4rem'}}>
        <p>Отправляем заказ на сервер...</p>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <h1>Оформление заказа</h1>
      {error && (
        <div style={{background:'#ffe6e6', color:'#d32f2f', padding:'1rem', borderRadius:'6px', marginBottom:'1rem'}}>
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="checkout-form">
        <input required placeholder="Ваше имя" value={form.name} onChange={e => setForm({...form, name: e.target.value})} disabled={status === 'loading'} />
        <input required placeholder="Телефон" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} disabled={status === 'loading'} />
        <input type="email" placeholder="Email (необязательно)" value={form.email} onChange={e => setForm({...form, email: e.target.value})} disabled={status === 'loading'} />
        <textarea required placeholder="Адрес доставки" value={form.address} onChange={e => setForm({...form, address: e.target.value})} rows="3" disabled={status === 'loading'} />
        
        <button type="submit" className="btn btn-primary btn-large" disabled={status === 'loading'}>
          {status === 'loading' ? 'Обработка...' : 'Подтвердить заказ'}
        </button>
      </form>
    </div>
  );
}
