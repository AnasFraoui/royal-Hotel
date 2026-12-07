import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import HomeSection from "./components/home.jsx";
import RoomsSection from "./components/RoomsSection.jsx";
import AboutSection from "./components/About.jsx";
import ContactSection from "./components/contact.jsx";
import Footer from "./components/footer.jsx";
import CartSidebar from "./components/CartSidebar.jsx";
import LoginSignup from "./components/loginSignup.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminReservations from "./pages/AdminReservations.jsx";
import AdminClients from "./pages/AdminClients.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap');
  body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; scroll-behavior: smooth; }
  h1, h2, h3, h4, h5, h6 { font-family: 'Playfair Display', serif; }
  .transition-all { transition: all 0.3s ease; }
`;

function Layout({ children, toggleCart, cartCount }) {
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith("/admin");
  return (
    <>
      <style>{fontStyles}</style>
      {!hideNavbar && <Navbar toggleCart={toggleCart} cartCount={cartCount} />}
      {children}
    </>
  );
}

const readCart = () => {
  try {
    const storedItems = JSON.parse(localStorage.getItem("cartItems") || "[]");
    return Array.isArray(storedItems) ? storedItems : [];
  } catch {
    localStorage.removeItem("cartItems");
    return [];
  }
};

const DemoBadge = () => (
  <div style={{ position: "fixed", left: 12, bottom: 12, zIndex: 3000, background: "#0c3b5e", color: "#fff", font: "600 12px system-ui", padding: "6px 12px", borderRadius: 20, opacity: 0.92, pointerEvents: "none" }}>
    Démo · données fictives
  </div>
);

function App() {
  const [cartItems, setCartItems] = useState(readCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((items) => items.some((existing) => existing.id === item.id) ? items : [...items, item]);
    setIsCartOpen(true);
  };
  const removeFromCart = (index) => {
    setCartItems((items) => items.filter((_, itemIndex) => itemIndex !== index));
  };
  const clearCart = () => setCartItems([]);
  const toggleCart = () => setIsCartOpen((isOpen) => !isOpen);

  if (isLoading) {
    return (
      <div className="app-loader" role="status" aria-live="polite">
        <style>{fontStyles}</style>
        <div className="app-loader__brand">Atlas Royal</div>
        <div className="spinner-border app-loader__spinner" aria-hidden="true" />
        <span className="visually-hidden">Chargement…</span>
        <style>{`.app-loader{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;background:#0c3b5e}.app-loader__brand{font:3rem 'Playfair Display',serif;color:#d4af37;margin-bottom:20px}.app-loader__spinner{color:#d4af37;width:3rem;height:3rem}`}</style>
      </div>
    );
  }

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <DemoBadge />
      <Routes>
        <Route path="/" element={<PublicRoute><LoginSignup /></PublicRoute>} />
        <Route path="/login" element={<PublicRoute><LoginSignup /></PublicRoute>} />
        <Route path="/home" element={
          <PrivateRoute>
            <Layout toggleCart={toggleCart} cartCount={cartItems.length}>
              <HomeSection />
              <RoomsSection addToCart={addToCart} />
              <AboutSection />
              <ContactSection />
              <Footer />
              <CartSidebar isOpen={isCartOpen} cartItems={cartItems} toggleCart={toggleCart} removeFromCart={removeFromCart} clearCart={clearCart} />
            </Layout>
          </PrivateRoute>
        } />
        <Route path="/admin" element={<PrivateRoute requiredRole="admin"><AdminLayout><AdminDashboard /></AdminLayout></PrivateRoute>} />
        <Route path="/admin-reservations" element={<PrivateRoute requiredRole="admin"><AdminLayout><AdminReservations /></AdminLayout></PrivateRoute>} />
        <Route path="/admin-clients" element={<PrivateRoute requiredRole="admin"><AdminLayout><AdminClients /></AdminLayout></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
