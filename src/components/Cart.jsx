function Cart({ cart, removeFromCart }) {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>Корзина</h2>

      {cart.length === 0 && <p className="cart-empty">Корзина пуста</p>}

      <div className="cart-items">
        {cart.map((item, index) => (
          <div key={index} className="cart-item">
            <div className="cart-item-info">
              <span className="cart-item-name">{item.name}</span>
              <span className="cart-item-price">{item.price} &#8376;</span>
            </div>
            <button
              className="remove-btn"
              onClick={() => removeFromCart(index)}
            >
              Удалить
            </button>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="cart-total">
          <span>Итого:</span>
          <span>{totalPrice} &#8376;</span>
        </div>
      )}
    </div>
  );
}

export default Cart;
