import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // Footer wapis add kar diya agar chahiye

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Flavours from './pages/Flavours';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import SignIn from './pages/SignIn'; 
import SignUp from './pages/SignUp';

// Flavours Detail Pages
import Blueberry from './flavours/Blueberry';
import Caramel from './flavours/Caramel';
import Chocolate from './flavours/Chocolate';
import Mango from './flavours/Mango';
import Pistachio from './flavours/Pistachio';
import Strawberry from './flavours/Strawberry';
import Vanilla from './flavours/Vanilla';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Main Pages: Ab About aur Contact ke alag routes hain */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/flavours" element={<Flavours />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Individual Flavour Pages */}
          <Route path="/blueberry" element={<Blueberry />} />
          <Route path="/caramel" element={<Caramel />} />
          <Route path="/chocolate" element={<Chocolate />} />
          <Route path="/mango" element={<Mango />} />
          <Route path="/pistachio" element={<Pistachio />} />
          <Route path="/strawberry" element={<Strawberry />} />
          <Route path="/vanilla" element={<Vanilla />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;