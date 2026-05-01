import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">{product.price} ₽</p>
      <p className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
        {product.stock > 0 ? `В наличии: ${product.stock}` : 'Нет в наличии'}
      </p>
      <Link to={`/product/${product.id}`} className="btn btn-primary">
        Подробнее
      </Link>
    </div>
  );
}
