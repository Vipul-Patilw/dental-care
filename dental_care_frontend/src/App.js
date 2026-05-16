// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductList from './ProductList';
import ProductDetail from './ProductDetail';
import BillingPage from './BillingPage';
function App() {
  return (
    <div className="App">
    <nav className="navbar">
      <div className="logo">DentingCare</div>
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Products</a></li>
        <li><a href="#">Cart </a></li>
      </ul>
    </nav>
    <Router>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/billing/" element={<BillingPage />} />
      </Routes>
    </Router>
    </div>
  );
}

export default App;
