import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/mockData';
import './Catalog.css';

const baseTypes = [
  { id: 1, name: 'E27' },
  { id: 2, name: 'E14' },
  { id: 3, name: 'GU10' }
];

export default function Catalog() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBaseType, setSelectedBaseType] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category.id === parseInt(selectedCategory);
    const matchesBaseType = selectedBaseType === 'all' || product.baseType.id === parseInt(selectedBaseType);
    const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
    return matchesSearch && matchesCategory && matchesBaseType && matchesPrice;
  });

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedBaseType('all');
    setPriceRange({ min: 0, max: 1000 });
  };

  return (
    <div className="catalog">
      <div className="container">
        <h1>Каталог</h1>
        
        <div className="catalog-layout">
          {/* Левая панель фильтров */}
          <aside className="filters-sidebar">
            <h3>Фильтры</h3>
            
            {/* Поиск */}
            <div className="filter-group">
              <label>Поиск</label>
              <input 
                type="text" 
                placeholder="Название..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="filter-input"
              />
            </div>
            
            {/* Категория */}
            <div className="filter-group">
              <label>Категория</label>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                <option value="all">Все</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            
            {/* Тип цоколя */}
            <div className="filter-group">
              <label>Тип цоколя</label>
              <select 
                value={selectedBaseType} 
                onChange={(e) => setSelectedBaseType(e.target.value)}
                className="filter-select"
              >
                <option value="all">Все</option>
                {baseTypes.map(bt => (
                  <option key={bt.id} value={bt.id}>{bt.name}</option>
                ))}
              </select>
            </div>
            
            {/* Цена */}
            <div className="filter-group">
              <label>Цена (₽)</label>
              <div className="price-inputs">
                <input 
                  type="number" 
                  placeholder="От"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({...priceRange, min: Number(e.target.value) || 0})}
                  min="0"
                  className="price-input"
                />
                <span>—</span>
                <input 
                  type="number" 
                  placeholder="До"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({...priceRange, max: Number(e.target.value) || 1000})}
                  min="0"
                  className="price-input"
                />
              </div>
            </div>
            
            {/* Кнопки */}
            <div className="filter-actions">
              <button onClick={resetFilters} className="btn btn-secondary">Сбросить</button>
            </div>
          </aside>
          
          {/* Сетка товаров */}
          <main className="products-area">
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <p className="no-results">Товары не найдены. Попробуйте изменить фильтры.</p>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
