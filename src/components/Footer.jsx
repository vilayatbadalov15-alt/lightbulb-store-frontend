import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <p>© {currentYear} Лампочки.РУ — Интернет-магазин осветительных приборов</p>
      </div>
    </footer>
  );
}