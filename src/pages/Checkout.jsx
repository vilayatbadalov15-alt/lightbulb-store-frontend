import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.removeItem('cart');
    navigate('/success');
  };

  return (
    <div className="container checkout-page">
      <h1>Оформление заказа</h1>
      <form onSubmit={handleSubmit} className="checkout-form">
        <input required placeholder="Ваше имя" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input required placeholder="Телефон" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <input type="email" placeholder="Email (необязательно)" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <textarea required placeholder="Адрес доставки" value={form.address} onChange={e => setForm({...form, address: e.target.value})} rows="3" />
        <button type="submit" className="btn btn-primary btn-large">Подтвердить заказ</button>
      </form>
    </div>
  );
}
