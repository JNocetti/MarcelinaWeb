import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Instagram } from 'lucide-react';
import { media } from '../lib/media';
import {
    CONTACT_ADDRESS,
    CONTACT_EMAIL,
    CONTACT_INSTAGRAM_HANDLE,
    CONTACT_INSTAGRAM_URL,
    CONTACT_MAPS_URL,
    CONTACT_PHONE_DISPLAY,
    CONTACT_PHONE_HREF,
} from '../data/products';
import { TricolorBars } from './TricolorBars';

export const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div className="footer-brand-col">
                    <Link to="/" className="footer-logo" aria-label="Chacinados La Marcelina — Inicio">
                        <img src={media('blackMarcelina.png')} alt="La Marcelina" />
                    </Link>
                    <p className="footer-tagline">
                        La Marcelina, sabores para disfrutar.
                    </p>
                    <TricolorBars light className="footer-bars" />
                </div>

                <div className="footer-col">
                    <h3 className="footer-heading">Explorar</h3>
                    <ul className="footer-list">
                        <li><Link to="/">Inicio</Link></li>
                        <li><Link to="/productos">Todos los productos</Link></li>
                        <li><Link to="/contacto">El establecimiento</Link></li>
                        <li><Link to="/cart">Tu pedido</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3 className="footer-heading">Líneas</h3>
                    <ul className="footer-list">
                        <li><Link to="/productos?categoria=Seco">Secos</Link></li>
                        <li><Link to="/productos?categoria=Fresco">Frescos</Link></li>
                        <li><Link to="/productos?categoria=Cocido">Cocidos</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3 className="footer-heading">Contacto</h3>
                    <ul className="footer-list footer-contact">
                        <li>
                            <MapPin size={15} aria-hidden="true" />
                            <a href={CONTACT_MAPS_URL} target="_blank" rel="noreferrer">
                                {CONTACT_ADDRESS}
                            </a>
                        </li>
                        <li>
                            <Phone size={15} aria-hidden="true" />
                            <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_DISPLAY}</a>
                        </li>
                        <li>
                            <Mail size={15} aria-hidden="true" />
                            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                        </li>
                        <li>
                            <Instagram size={15} aria-hidden="true" />
                            <a href={CONTACT_INSTAGRAM_URL} target="_blank" rel="noreferrer">
                                {CONTACT_INSTAGRAM_HANDLE}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-inner">
                    <p>© {year} Chacinados La Marcelina · Juan Lacaze, Colonia, Uruguay.</p>
                    <p>Industria Uruguaya</p>
                </div>
            </div>
        </footer>
    );
};
