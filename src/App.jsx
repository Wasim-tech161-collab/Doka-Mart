import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";
import CheckOut from "./pages/CheckOut";

// Try removing the .jsx extension, Vite prefers it this way:
import ContactPage from "./pages/ContactPage"; 
// 1. Import the component

const App = () => {
  return (
    <CartProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-950 text-white">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<CheckOut />} />
              <Route path="/contact" element={<ContactPage />} /> {/* 2. Add the Route */}
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
};
export default App;