export const products = [
  {
    id: 1,
    name: "LED лампа E27 10Вт",
    price: 150.5,
    stock: 100,
    description: "Яркая энергосберегающая лампа, теплый свет 3000K",
    category: { id: 1, name: "LED лампы" },
    baseType: { id: 1, name: "E27" },
    image: "https://via.placeholder.com/300x300?text=LED+E27",
    reviews: [
      { id: 1, author_name: "Алексей", rating: 5, text: "Отличная лампа!" }
    ]
  },
  {
    id: 2,
    name: "Галогенная лампа E14",
    price: 89,
    stock: 50,
    description: "Классическая галогенная лампа",
    category: { id: 2, name: "Галогенные" },
    baseType: { id: 2, name: "E14" },
    image: "https://via.placeholder.com/300x300?text=Halogen+E14",
    reviews: []
  },
  {
    id: 3,
    name: "LED шар GU10",
    price: 220,
    stock: 30,
    description: "Светодиодный шар с цоколем GU10",
    category: { id: 1, name: "LED лампы" },
    baseType: { id: 3, name: "GU10" },
    image: "https://via.placeholder.com/300x300?text=LED+GU10",
    reviews: []
  },
  {
    id: 4,
    name: "Лампа накаливания",
    price: 45,
    stock: 200,
    description: "Классическая лампа Ильича",
    category: { id: 3, name: "Накаливания" },
    baseType: { id: 1, name: "E27" },
    image: "https://via.placeholder.com/300x300?text=Incandescent",
    reviews: []
  }
];

export const categories = [
  { id: 1, name: "LED лампы" },
  { id: 2, name: "Галогенные" },
  { id: 3, name: "Накаливания" }
];
