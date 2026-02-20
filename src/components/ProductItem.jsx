function ProductItem({ product, addToCart }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <span className="product-category">{product.category}</span>
      <p className="product-price">{product.price} &#8376;</p>
      <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
        Добавить в корзину
      </button>
    </div>
  );
}

export default ProductItem;
