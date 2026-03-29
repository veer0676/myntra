import React from "react";
import MyntraHeader from "./MyntraHeader";
import Banner1 from "./Banner1";
import Products from "./Products";
import Footer from "./Footer";
import Wishlist from "./Wishlist";
import Cart from "./Cart";
import MenTshirt from "./MenTshirt";
import Login from "./Login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./Homepage";
import Startpage from "./Startpage";
import Signup from "./Signup";
import ScrollToTop from "./ScrollToTop";
function App() {
  return (
    <Router>
            <ScrollToTop />
      <MyntraHeader />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/mentshirt" element={<MenTshirt />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
