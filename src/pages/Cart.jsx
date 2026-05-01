import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart')) || []);
  }, []);

  const removeItem = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(newCart));
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="container cart-empty">
        <h1>Корзина пуста</h1>
        <Link to="/catalog" className="btn btn-primary">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>Корзина</h1>
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-img" />
            <div className="cart-details">
              <h3>{item.name}</h3>
              <p>{item.price} ₽ × {item.qty}</p>
            </div>
            <div className="cart-actions">
              <span className="cart-total">{item.price * item.qty} ₽</span>
              <button onClick={() => removeItem(item.id)} className="btn-remove">Удалить</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h2>Итого: {total} ₽</h2>
        <Link to="/checkout" className="btn btn-primary btn-large">Оформить заказ</Link>
      </div>
    </div>
  );
}
