import React, { useState } from 'react';
import '../Styles/Products.css';

const products = [
  { 
    id: 1, 
    name: 'Premium Dog Food', 
    basePrice: 2499, 
    image: '/Images/Images/dog.png',
    variants: ['Chicken', 'Beef', 'Fish'],
    sizes: ['Small', 'Large']
  },
  { 
    id: 2, 
    name: 'Cat Treats', 
    basePrice: 1699, 
    image: '/Images/Images/cat.png',
    variants: ['Salmon', 'Tuna', 'Chicken'],
    sizes: ['100g', '250g']
  },
  { 
    id: 3, 
    name: 'Pet Collar', 
    basePrice: 3299, 
    image: '/Images/Images/beagle.png',
    variants: ['Red', 'Blue', 'Black'],
    sizes: ['Small', 'Medium', 'Large']
  },
  { 
    id: 4, 
    name: 'Horse Nutrition', 
    basePrice: 4199, 
    image: '/Images/Images/horse.png',
    variants: ['Vitamin', 'Protein', 'Mineral'],
    sizes: ['1kg', '5kg']
  }
];

const Products = () => {
  const [cart, setCart] = useState([]);
  const [selectedVariants, setSelectedVariants] = useState({});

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
      price: product.basePrice + (variant.size === 'Large' || variant.size === '250g' || variant.size === '5kg' ? 500 : 0)
    };
    setCart([...cart, cartItem]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="productsPage">
      <h1>Our Products</h1>
      <div className="cartCounter">Cart: {cart.length} items</div>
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
                <span className="price">Rs {currentPrice.toLocaleString()}</span>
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
