import React, { useState, useEffect } from 'react';
import '../Styles/Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
    calculateTotal(savedCart);
  };

  const calculateTotal = (items) => {
    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotal(totalAmount);
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(index);
      return;
    }
    const updatedCart = [...cartItems];
    updatedCart[index].quantity = newQuantity;
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    calculateTotal(updatedCart);
  };

  const removeItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    calculateTotal(updatedCart);
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
    setTotal(0);
  };

  const checkout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert(`Order placed successfully! Total: ₹${total.toLocaleString()}`);
    clearCart();
  };

  return (
    <div className="cartPage">
      <h1>Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="emptyCart">
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
        </div>
      ) : (
        <>
          <div className="cartItems">
            {cartItems.map((item, index) => (
              <div key={index} className="cartItem">
                <img src={item.image} alt={item.name} />
                <div className="itemDetails">
                  <h3>{item.name}</h3>
                  <p>{item.variant} • {item.size}</p>
                  <span className="itemPrice">₹{item.price.toLocaleString()}</span>
                </div>
                <div className="quantityControls">
                  <button onClick={() => updateQuantity(index, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                </div>
                <div className="itemTotal">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </div>
                <button className="removeBtn" onClick={() => removeItem(index)}>×</button>
              </div>
            ))}
          </div>
          
          <div className="cartSummary">
            <div className="totalSection">
              <h3>Total: ₹{total.toLocaleString()}</h3>
              <div className="cartActions">
                <button className="clearBtn" onClick={clearCart}>Clear Cart</button>
                <button className="checkoutBtn" onClick={checkout}>Checkout</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;