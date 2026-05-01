import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/mockData';
import './Product.css';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const [qty, setQty] = useState(1);

  if (!product) {
    navigate('/catalog');
    return null;
  }

  const handleAddToCart = () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Товар добавлен в корзину');
    navigate('/cart');
  };

  return (
    <div className="product-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn-back">← Назад к каталогу</button>
        
        <div className="product-content">
          <div className="product-image-wrapper">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-info">
            <h1>{product.name}</h1>
            <p className="price">{product.price} ₽</p>
            <p className={`stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.stock > 0 ? `✓ В наличии: ${product.stock} шт.` : '✗ Нет в наличии'}
            </p>
            
            <div className="product-meta">
              <p><b>Категория:</b> {product.category.name}</p>
              <p><b>Тип цоколя:</b> {product.baseType.name}</p>
            </div>
            
            <p className="description">{product.description}</p>

            <div className="actions">
              <label>
                Количество:
                <input 
                  type="number" 
                  min="1" 
                  max={product.stock} 
                  value={qty} 
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                  disabled={product.stock === 0}
                />
              </label>
              <button 
                className="btn btn-primary" 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {product.stock > 0 ? 'В корзину' : 'Нет в наличии'}
              </button>
            </div>
          </div>
        </div>

        {/* Отзывы */}
        <section className="reviews-section">
          <h2>Отзывы ({product.reviews.length})</h2>
          {product.reviews.length === 0 ? (
            <p className="no-reviews">Пока нет отзывов. Будьте первым!</p>
          ) : (
            <div className="reviews-list">
              {product.reviews.map(review => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <b>{review.author_name}</b>
                    <span className="rating">{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</span>
                  </div>
                  <p className="review-text">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
