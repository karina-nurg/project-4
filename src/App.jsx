import { useState } from "react";
import Cart from './components/Cart';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';
import './App.css'

const productsData = [
  { id: 1, name: 'Книга', price: 500, category: 'Книги' },
  { id: 2, name: 'Футболка', price: 1500, category: 'Одежда' },
  { id: 3, name: 'Наушники', price: 3000, category: 'Электроника' },
  { id: 4, name: 'Штаны', price: 2000, category: 'Одежда' },
  { id: 5, name: 'Телефон', price: 25000, category: 'Электроника' },
];

function App() {


  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Все");

  const categories = ["Все", ...new Set(productsData.map(p => p.category))];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item, index) => index !== id));
  };

  const filteredProducts =
    selectedCategory === "Все"
      ? productsData
      : productsData.filter(p => p.category === selectedCategory);

  return (
    <div className="app">
      <h1 className="app-header">Корзина покупок</h1>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <ProductList products={filteredProducts} addToCart={addToCart} />

      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
}

export default App;