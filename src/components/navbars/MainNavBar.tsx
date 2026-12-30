import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { media } from '../../lib/media';

const NAV_ITEMS = [
    { to: '/', label: 'Inicio' },
    { to: '/productos', label: 'Productos' },
    { to: '/contacto', label: 'Contacto' },
];

const MainNavbar = () => {
    const { totalCount } = useCart();
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 18);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [location.pathname, location.search]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const isActive = (to: string) =>
        to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

    return (
        <>
            <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
                <div className="site-header-inner">
                    <Link
                        to="/"
                        className="brand"
                        aria-label="Chacinados La Marcelina — Inicio"
                        onClick={() => setOpen(false)}
                    >
                        <img src={media('mainIcon.png')} alt="La Marcelina" />
                    </Link>

                    <nav className="desktop-nav" aria-label="Principal">
                        <ul className="nav-links">
                            {NAV_ITEMS.map((item) => {
                                const active = isActive(item.to);
                                return (
                                    <li key={item.to}>
                                        <Link
                                            to={item.to}
                                            className={`nav-link${active ? ' is-active' : ''}`}
                                            aria-current={active ? 'page' : undefined}
                                        >
                                            {item.label}
                                            {active && (
                                                <motion.span
                                                    layoutId="nav-active-bar"
                                                    className="nav-active-bar"
                                                    transition={{
                                                        type: 'spring',
                                                        stiffness: 420,
                                                        damping: 36,
                                                    }}
                                                />
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        <Link
                            to="/cart"
                            className={`cart-pill${isActive('/cart') ? ' is-active' : ''}`}
                            aria-current={isActive('/cart') ? 'page' : undefined}
                            aria-label={
                                totalCount > 0
                                    ? `Tu pedido (${totalCount} productos)`
                                    : 'Tu pedido (vacío)'
                            }
                        >
                            <ShoppingBag size={16} strokeWidth={1.9} aria-hidden="true" />
                            <span>Pedido</span>
                            <AnimatePresence mode="wait">
                                {totalCount > 0 && (
                                    <motion.span
                                        key={totalCount}
                                        className="cart-count"
                                        initial={{ scale: 0.6, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0.6, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {totalCount}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>
                    </nav>

                    <div className="mobile-controls">
                        <Link
                            to="/cart"
                            className={`cart-pill compact${isActive('/cart') ? ' is-active' : ''}`}
                            aria-label={
                                totalCount > 0
                                    ? `Tu pedido (${totalCount} productos)`
                                    : 'Tu pedido'
                            }
                        >
                            <ShoppingBag size={17} strokeWidth={1.9} aria-hidden="true" />
                            {totalCount > 0 && <span className="cart-count">{totalCount}</span>}
                        </Link>

                        <button
                            type="button"
                            className="menu-button"
                            aria-expanded={open}
                            aria-controls="menu-movil"
                            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                            onClick={() => setOpen((value) => !value)}
                        >
                            {open ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            className="mobile-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            onClick={() => setOpen(false)}
                            aria-hidden="true"
                        />
                        <motion.nav
                            id="menu-movil"
                            className="mobile-drawer"
                            aria-label="Menú móvil"
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <ul className="mobile-nav-list">
                                {NAV_ITEMS.map((item, idx) => {
                                    const active = isActive(item.to);
                                    return (
                                        <motion.li
                                            key={item.to}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.04 * idx, duration: 0.24 }}
                                        >
                                            <Link
                                                to={item.to}
                                                className={`mobile-nav-link${active ? ' is-active' : ''}`}
                                                aria-current={active ? 'page' : undefined}
                                                onClick={() => setOpen(false)}
                                            >
                                                {item.label}
                                            </Link>
                                        </motion.li>
                                    );
                                })}
                                <motion.li
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.14, duration: 0.24 }}
                                >
                                    <Link
                                        to="/cart"
                                        className={`mobile-nav-link${isActive('/cart') ? ' is-active' : ''}`}
                                        aria-current={isActive('/cart') ? 'page' : undefined}
                                        onClick={() => setOpen(false)}
                                    >
                                        Tu pedido{totalCount > 0 ? ` (${totalCount})` : ''}
                                    </Link>
                                </motion.li>
                            </ul>
                            <p className="mobile-drawer-tagline">
                                La Marcelina, sabores para disfrutar.
                            </p>
                        </motion.nav>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default MainNavbar;
