# 💡 Lightbulb Store Frontend

Фронтенд-часть интернет-магазина осветительных приборов. Реализована на React с использованием Redux Toolkit для управления состоянием и `fetch` для взаимодействия с backend-микросервисами.

## 🛠 Стек технологий
- **React 18** + **Vite**
- **Redux Toolkit** + **React Redux** (глобальное состояние)
- **React Router DOM** (маршрутизация)
- **Fetch API** (HTTP-запросы к микросервисам)
- **CSS** (адаптивная верстка, mobile-first)

## ✨ Реализованный функционал
- 📦 Загрузка каталога и карточек товаров из Product Service (`GET /api/products`)
- 🛒 Корзина на Redux с синхронизацией в `localStorage`
- 📝 Оформление заказа через Order Service (`POST /api/orders`)
- ✅ Валидация и обработка ответов/ошибок сервера
- 🔍 Фильтрация товаров на клиенте (поиск, категория, цоколь, цена)
- 📱 Полная адаптивность (от 320px до десктопа)

## 🚀 Запуск проекта
```bash
npm install
npm run dev
Приложение откроется на http://localhost:5173
📂 Структура проекта
src/
├── api/          # Слой HTTP-запросов (fetch)
├── store/        # Redux slices (products, cart, orders)
├── components/   # Переиспользуемые UI-компоненты
├── pages/        # Страницы приложения (Routing)
── App.jsx       # Настройка роутера и глобальных эффектов
Backend-часть
Микросервисы товаров и заказов: https://github.com/vilayatbadalov15-alt/lightbulb-store?spm=a2ty_o01.29997173.0.0.7cfb55fbhow3dB
