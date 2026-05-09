import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { api } from '../api';
import { addToCart } from '../store/cartSlice';
import './Product.css';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api.getProductById(id)
      .then(data => { setProduct(data); setLoading(false); })
      .catch(() => navigate('/catalog'));
  }, [id, navigate]);

  if (loading) return <div className="container" style={{padding:'4rem', textAlign:'center'}}>Загрузка...</div>;
  if (!product) return null;

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity: qty }));
    navigate('/cart');
  };

  return (
    <div className="product-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn-back">← Назад к каталогу</button>
        
        <div className="product-content">
          <div className="product-image-wrapper">
            <img src={product.image_url || 'https://via.placeholder.com/400'} alt={product.name} />
          </div>
          
          <div className="product-info">
            <h1>{product.name}</h1>
            <p className="price">{product.price} ₽</p>
            <p className={`stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.stock > 0 ? `✓ В наличии: ${product.stock} шт.` : '✗ Нет в наличии'}
            </p>
            
            <div className="product-meta">
              <p><b>Категория:</b> {product.category?.name || '—'}</p>
              <p><b>Тип цоколя:</b> {product.base_type?.name || '—'}</p>
            </div>
            
            <p className="description">{product.description}</p>

            <div className="actions">
              <label>
                Количество:
                <input type="number" min="1" max={product.stock} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value)))} disabled={product.stock === 0} />
              </label>
              <button className="btn btn-primary" onClick={handleAddToCart} disabled={product.stock === 0}>
                {product.stock > 0 ? 'В корзину' : 'Нет в наличии'}
              </button>
            </div>
          </div>
        </div>

        <section className="reviews-section">
          <h2>Отзывы ({product.reviews?.length || 0})</h2>
          {product.reviews?.length === 0 ? (
            <p className="no-reviews">Пока нет отзывов.</p>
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
