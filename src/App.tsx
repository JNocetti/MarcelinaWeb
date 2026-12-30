import { Routes, Route, Link } from 'react-router-dom';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import './App.css';
import MainNavBar from './components/navbars/MainNavBar';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import ScrollToTop from './components/ScrollToTop';
import CartPage from './pages/CartPage';
import ContactPage from './pages/ContactPage';
import { Footer } from './components/Footer';
import { useCart } from './context/CartContext';

function CartToastBanner() {
    const { toast, dismissToast } = useCart();

    return (
        <AnimatePresence>
            {toast && (
                <motion.div
                    key={toast.id}
                    className="cart-toast"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="cart-toast-icon" aria-hidden="true">
                        <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span className="cart-toast-text">{toast.message}</span>
                    <Link to="/cart" className="cart-toast-link" onClick={dismissToast}>
                        Ver pedido
                    </Link>
                    <button
                        type="button"
                        className="cart-toast-close"
                        onClick={dismissToast}
                        aria-label="Cerrar aviso"
                    >
                        <X size={14} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function App() {
    return (
        <MotionConfig reducedMotion="user">
            <div className="app-shell">
                <a className="skip-link" href="#contenido">Saltar al contenido</a>
                <ScrollToTop />
                <MainNavBar />
                <div className="app-main">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/productos" element={<ProductPage />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/contacto" element={<ContactPage />} />
                        <Route path="*" element={<Home />} />
                    </Routes>
                </div>
                <Footer />
                <CartToastBanner />
            </div>
        </MotionConfig>
    );
}

export default App;
