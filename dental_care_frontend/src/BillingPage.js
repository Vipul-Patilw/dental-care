import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './BillingPage.css';

function BillingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, quantity } = location.state;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const basic = product.price * quantity;
  const gst = basic * 0.18;
  const total = basic + gst;

  const handlePay = () => {
    axios.post('http://localhost:8000/dental-products-ecommerse/api/orders/', {
      name,
      phone,
      address,
      items: [{ product_id: product.id, quantity }]
    })
      .then(() => {
        alert('Order placed successfully!');
        navigate('/');
      })
      .catch(err => alert('Error placing order'));
  };

  return (
    <div className="billing-page">
      <h2>Billing Details</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} />
      <textarea placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />

      <div className="summary">
        <h3>Order Summary</h3>
        <p>Product: {product.name}</p>
        <p>Quantity: {quantity}</p>
        <p>Basic Amount: ₹{basic.toFixed(2)}</p>
        <p>GST (18%): ₹{gst.toFixed(2)}</p>
        <h4>Total: ₹{total.toFixed(2)}</h4>
      </div>

      <button onClick={handlePay}>Pay Now</button>
    </div>
  );
}

export default BillingPage;