import ProductItem from "./ProductItem";

function ProductList({ products, addToCart }) {
  return (
    <div className="product-list">
      <h2>Товары</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
