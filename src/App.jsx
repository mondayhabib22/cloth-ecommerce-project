import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <Router>
      <a
        href="#main-content"
        className="absolute -top-10 left-1.5 bg-blue-500 text-white px-2 py-1 no-underline rounded z-50 focus:top-1.5"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="min-h-screen py-8 pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
