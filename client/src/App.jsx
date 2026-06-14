import React from 'react';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './components/tools/CartContext';
import ShoppingCart from './components/ShoppingCart/ShoppingCart';
import Navigation from './components/Navigation/Navigation';
import DisplayItems from './components/DisplayItems/DisplayItems';
import Home from './components/Home/Home';
import CurrentInvitation from './components/currentItem/CurrentInvitation';
import Orders from './components/ShoppingCart/Orders';
import Dashboard from './components/Dashboard/Dashboard';
import { AuthProvider } from './components/tools/AuthContext';
import CurrentItemRouter from './components/CurrentItemRouter';
import ContactUs from './components/ContactUs/ContactUs';
import FooterNav from './components/Navigation/Footernav';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="app-container">
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shoppingCart" element={<ShoppingCart />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/:category" element={<DisplayItems />} />
              <Route path="/:category/current/:id" element={<CurrentItemRouter />} />
              <Route path="/ContactUs" element={<ContactUs />} />
            </Routes>
            <FooterNav/>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App