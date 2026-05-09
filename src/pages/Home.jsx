import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import './Home.css';

export default function Home() {
  const { items: products, status } = useSelector(state => state.products);
  const popularProducts = status === 'succeeded' ? products.slice(0, 4) : [];

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Интернет-магазин лампочек</h1>
          <p>LED, галогенные и лампы накаливания с доставкой</p>
          <Link to="/catalog" className="btn btn-primary btn-large">Перейти в каталог</Link>
        </div>
      </section>

      <section className="popular-section">
        <div className="container">
          <h2>Популярные товары</h2>
          {status === 'loading' && <p style={{textAlign:'center'}}>Загрузка...</p>}
          <div className="products-grid">
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
