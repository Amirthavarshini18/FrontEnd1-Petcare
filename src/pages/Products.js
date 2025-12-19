import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../Styles/Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState({});

  useEffect(() => {
    loadProducts();
    updateCartCount();
  }, []);

  const loadProducts = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login to view products');
        return;
      }

      const response = await fetch('http://localhost:5000/api/v1/products/all', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const result = await response.json();
      
      if (response.ok) {
        const formattedProducts = result.data.map(product => ({
          ...product,
          id: product._id,
          variants: product.variants ? product.variants.split(',') : [],
          sizes: product.sizes ? product.sizes.split(',') : []
        }));
        setProducts(formattedProducts);
      } else {
        console.error('Error loading products:', result.message);
        if (response.status === 401) {
          alert('Session expired. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('auth');
          window.location.href = '/login';
        }
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Failed to load products. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartCount(cart.reduce((total, item) => total + item.quantity, 0));
  };

  const handleVariantChange = (productId, type, value) => {
    setSelectedVariants(prev => ({
      ...prev,
      [productId]: { ...prev[productId], [type]: value }
    }));
  };

  const addToCart = (product) => {
    const variant = selectedVariants[product.id] || {};
    const cartItem = {
      ...product,
      variant: variant.variant || product.variants[0],
      size: variant.size || product.sizes[0],
      price: product.basePrice + (variant.size === 'Large' || variant.size === '250g' || variant.size === '5kg' ? 500 : 0),
      quantity: 1
    };
    
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItemIndex = existingCart.findIndex(item => 
      item.id === product.id && 
      item.variant === cartItem.variant && 
      item.size === cartItem.size
    );
    
    if (existingItemIndex >= 0) {
      existingCart[existingItemIndex].quantity += 1;
    } else {
      existingCart.push(cartItem);
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="productsPage">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="productsPage">
      <h1>Pet Care Products</h1>
      <div className="cartHeader">
        <Link to="/cart" className="cartCounter">
          🛒 Cart: {cartCount} items
        </Link>
      </div>
      <div className="productsGrid">
        {products.map(product => {
          const variant = selectedVariants[product.id] || {};
          const currentPrice = product.basePrice + (variant.size === 'Large' || variant.size === '250g' || variant.size === '5kg' ? 500 : 0);
          
          return (
            <div key={product.id} className="productCard">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              
              <div className="variants">
                <label>Flavor:</label>
                <select onChange={(e) => handleVariantChange(product.id, 'variant', e.target.value)}>
                  {product.variants.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              
              <div className="variants">
                <label>Size:</label>
                <select onChange={(e) => handleVariantChange(product.id, 'size', e.target.value)}>
                  {product.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              <div className="productFooter">
                <span className="price">₹ {currentPrice.toLocaleString()}</span>
                <button className="addBtn" onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;