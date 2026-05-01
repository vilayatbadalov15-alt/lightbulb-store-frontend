import { Link } from 'react-router-dom';
import './Success.css';

export default function Success() {
  return (
    <div className="container success-page">
      <div className="success-box">
        <h1>✅ Заказ успешно оформлен!</h1>
        <p>Спасибо за покупку. Мы свяжемся с вами в ближайшее время.</p>
        <Link to="/catalog" className="btn btn-primary">Вернуться в каталог</Link>
      </div>
    </div>
  );
}
