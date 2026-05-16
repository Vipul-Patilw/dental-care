import React, { useEffect, useState } from 'react';
import { useParams,useNavigate  } from 'react-router-dom';
import axios from 'axios';
import './ProductDetail.css';
import './App.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryAvailable, setDeliveryAvailable] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/dental-products-ecommerse/api/products/${id}/`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const checkDelivery = () => {
    // Mock check for demonstration
    if (pincode === '411001' || pincode === '400001') {
      setDeliveryAvailable(true);
    } else {
      setDeliveryAvailable(false);
    }
  };

  const handleOrder = () => {
    alert("Redirecting to order with quantity: " + quantity);
  };
  const handleBuyNow = () => {
    navigate('/billing', {
      state: {
        product: product,
        quantity: quantity
      }
    });
  };

  const handleAddToCart = () => {
    alert(`Added ${quantity} item(s) to cart. Total: ₹${product.price * quantity}`);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="App">
    {/* <nav className="navbar">
    <div className="logo">DentingCare</div>
    <ul className="nav-links">
      <li><a href="#">Home</a></li>
      <li><a href="#">Products</a></li>
      <li><a href="#">Cart </a></li>
    </ul>
  </nav> */}
  <div className="product-detail">
      <div className="detail-image">
        <img src={`${product.image}`} alt={product.name} />
      </div>
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p className="description">{product.description}</p>
        <h4 className="price">₹{(product.price * quantity).toFixed(2)}</h4>
        <p><strong>Specifications:</strong> {product.specifications}</p>

        <div className="actions">
          <label>Quantity: </label>
          <input type="number" min="1" value={quantity} onChange={e => setQuantity(parseInt(e.target.value))} />
        </div>

        <div className="delivery-check">
          <input type="text" placeholder="Enter Pincode" value={pincode} onChange={e => setPincode(e.target.value)} />
          <button onClick={checkDelivery}>Check Delivery</button>
          {deliveryAvailable !== null && (
            <p style={{ color: deliveryAvailable ? 'green' : 'red' }}>
              {deliveryAvailable ? 'Delivery Available!' : 'Delivery Not Available'}
            </p>
          )}
        </div>

        <div className="button-group">
          <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
          
          <button className="buy-now-btn" onClick={handleBuyNow}>Buy Now</button>
        </div>
      </div>

      <div className="reviews">
        <h3>Customer Reviews</h3>
        {product.reviews && product.reviews.length > 0 ? (
          product.reviews.map((review, index) => (
            <div className="review" key={index}>
              <strong>{review.name}</strong>
              <p>{review.comment}</p>
              <span>Rating: {review.rating}/5</span>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    </div>
    </div>
  );
}

export default ProductDetail;