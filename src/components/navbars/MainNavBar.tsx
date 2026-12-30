import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { media } from '../../lib/media';

const MainNavbar = () => {
    const { cartItems } = useCart();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <header className="site-header">
            <a className="skip-link" href="#contenido">Saltar al contenido</a>
            <div className="site-header-inner">
                <Link to="/" className="brand" aria-label="La Marcelina, inicio" onClick={close}>
                    <img src={media('mainIcon.png')} alt="" />
                </Link>
                <button
                    type="button"
                    className="menu-button"
                    aria-expanded={open}
                    aria-controls="navegacion"
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? 'Cerrar' : 'Menú'}
                </button>
                <nav id="navegacion" aria-label="Principal">
                    <ul className={`nav-links${open ? ' open' : ''}`}>
                        <li><Link to="/" onClick={close}>Inicio</Link></li>
                        <li><Link to="/productos" onClick={close}>Productos</Link></li>
                        <li><Link to="/contacto" onClick={close}>Contacto</Link></li>
                        <li>
                            <Link to="/cart" onClick={close}>
                                Pedido{cartItems.length > 0 ? ` (${cartItems.length})` : ''}
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default MainNavbar;
