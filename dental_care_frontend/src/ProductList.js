import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ProductList.css';
import './App.css';
import { Link } from 'react-router-dom';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });

  useEffect(() => {
    axios.get('http://localhost:8000/dental-products-ecommerse/api/products/')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);
  const addToCart = (product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += 1;
      setCart([...cart]);
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    setShowPopup(true);
  };

  const handleOrder = () => {
    const items = cart.map(item => ({ product: item.product.id, quantity: item.quantity }));
    axios.post('http://localhost:8000/api/orders/', {
      ...formData,
      items
    }).then(() => {
      alert("Order placed successfully!");
      setCart([]);
      setFormData({ name: '', phone: '', address: '' });
      setShowPopup(false);
    }).catch(err => console.error(err));
  };

  return (
    <div className="App">
      {/* <nav className="navbar">
        <div className="logo">DentingCare</div>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Products</a></li>
          <li><a href="#">Cart ({cart.length})</a></li>
        </ul>
      </nav> */}

      <header className="hero">
        <h1>Premium Dental Care Products</h1>
        <p>Trusted by professionals, made for everyone.</p>
      </header>

      <div className="product-grid">
        {products.map(product => (
           
          <div className="product-card" key={product.id}>
            <Link to={`/product/${product.id}`} key={product.id} >
            <img src={`${product.image}`} alt={product.name} />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <h3>₹{product.price}</h3>
              </Link>
            <button className="buy-button" onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        
        ))}
      </div>

      {showPopup && (
  <div className="popup" onClick={() => setShowPopup(false)}>
    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
      <span className="close" onClick={() => setShowPopup(false)}>&times;</span>
      <h2>Enter Your Details</h2>
      <input type="text" placeholder="Your Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
      <input type="text" placeholder="Phone Number" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
      <textarea placeholder="Address" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })}></textarea>
      <button onClick={handleOrder}>Pay Now</button>
    </div>
  </div>
)}
    </div>
  );
}

export default ProductList;
