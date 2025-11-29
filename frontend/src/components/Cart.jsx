import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getCartCount } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h3>Your cart is empty</h3>
        <p>Add items from restaurants to see them here</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Cart ({getCartCount()} items)</h2>
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.food._id} className="cart-item">
            <div className="item-info">
              <h4>{item.food.name}</h4>
              <p>₹{item.food.discountPrice || item.food.price}</p>
            </div>
            <div className="quantity-controls">
              <button onClick={() => updateQuantity(item.food._id, item.quantity - 1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.food._id, item.quantity + 1)}>
                +
              </button>
            </div>
            <button 
              className="remove-btn"
              onClick={() => removeFromCart(item.food._id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>Total: ₹{getCartTotal()}</h3>
        <Link to="/checkout" className="checkout-btn">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;