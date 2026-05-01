import { Link } from 'react-router-dom';
import './Header.css';

export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">ЛАМПОЧКИ.РУ</Link>
        <nav className="nav">
          <Link to="/catalog">Каталог</Link>
          <Link to="/cart" className="cart-link">
            Корзина {cartCount > 0 && `(${cartCount})`}
          </Link>
        </nav>
      </div>
    </header>
  );
}
