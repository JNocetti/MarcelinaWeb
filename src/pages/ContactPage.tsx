import { MapPin, Phone, Mail, Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import { media } from '../lib/media';
import FadeInSection from '../components/FadeInSection';
import { TricolorBars } from '../components/TricolorBars';
import {
    CONTACT_ADDRESS,
    CONTACT_EMAIL,
    CONTACT_INSTAGRAM_HANDLE,
    CONTACT_INSTAGRAM_URL,
    CONTACT_MAPS_URL,
    CONTACT_PHONE_DISPLAY,
    CONTACT_PHONE_HREF,
    WHATSAPP_NUMBER,
} from '../data/products';

const ContactPage = () => (
    <main id="contenido">
        {/* Cabecera oscura con la fachada real nocturna del local */}
        <section className="section-dark contact-hero">
            <div className="page storefront-split">
                <FadeInSection className="storefront-copy">
                    <div className="hero-eyebrow">
                        <TricolorBars light />
                        <span>Contacto y ubicación</span>
                    </div>
                    <h1 className="hero-title contact-title">
                        El establecimiento, en <em>Juan Lacaze.</em>
                    </h1>
                    <p className="hero-lede">
                        Te esperamos en Ruta 54, km 5,300 con toda nuestra línea de chacinados, cortes premium y atención personalizada.
                    </p>
                    <div className="hero-actions">
                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                                'Hola, quisiera realizar una consulta a Chacinados La Marcelina.'
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-primary"
                        >
                            <MessageCircle size={17} aria-hidden="true" />
                            <span>Escribir por WhatsApp</span>
                        </a>
                        <a
                            href={CONTACT_MAPS_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-ghost-light"
                        >
                            <span>Abrir en Google Maps</span>
                            <ExternalLink size={15} aria-hidden="true" />
                        </a>
                    </div>
                </FadeInSection>

                <FadeInSection delay={0.12} className="storefront-media">
                    <figure className="storefront-frame">
                        <img
                            src={media('hero/local-noche.jpg')}
                            alt="Fachada iluminada de noche de Chacinados La Marcelina y Desosado en Juan Lacaze"
                        />
                        <figcaption className="hero-caption">
                            <span>Chacinados · Desosado · Local de venta</span>
                            <span>Ruta 54, km 5,300</span>
                        </figcaption>
                    </figure>
                </FadeInSection>
            </div>
        </section>

        {/* Historia / Origen y canales de contacto */}
        <section className="section-ivory">
            <div className="page contact-body-grid">
                <FadeInSection className="editorial-copy">
                    <p className="kicker">Origen</p>
                    <h2 className="section-title">De Juan Lacaze a tu mesa.</h2>
                    <p className="body-lead">
                        Desde nuestros orígenes en Juan Lacaze, nos especializamos en la elaboración de productos chacinados, seleccionando cuidadosamente las mejores carnes uruguayas provenientes de establecimientos de excelencia.
                    </p>
                    <p className="body-muted">
                        Con el objetivo de estar cada vez más cerca de nuestros consumidores, inauguramos un local de venta al público que ofrece cortes premium y atención personalizada. Nuestra meta es liderar el mercado de chacinados y cortes de alta calidad, cumpliendo con los más altos estándares, tanto a nivel nacional como internacional.
                    </p>
                </FadeInSection>

                <FadeInSection delay={0.1} className="contact-channels">
                    <a href={CONTACT_MAPS_URL} target="_blank" rel="noreferrer" className="contact-tile">
                        <span className="contact-tile-icon" aria-hidden="true">
                            <MapPin size={19} />
                        </span>
                        <div>
                            <span className="contact-tile-label">Dirección</span>
                            <strong>{CONTACT_ADDRESS}</strong>
                        </div>
                    </a>

                    <a href={CONTACT_PHONE_HREF} className="contact-tile">
                        <span className="contact-tile-icon" aria-hidden="true">
                            <Phone size={19} />
                        </span>
                        <div>
                            <span className="contact-tile-label">Teléfono</span>
                            <strong>{CONTACT_PHONE_DISPLAY}</strong>
                        </div>
                    </a>

                    <a href={`mailto:${CONTACT_EMAIL}`} className="contact-tile">
                        <span className="contact-tile-icon" aria-hidden="true">
                            <Mail size={19} />
                        </span>
                        <div>
                            <span className="contact-tile-label">Correo electrónico</span>
                            <strong>{CONTACT_EMAIL}</strong>
                        </div>
                    </a>

                    <a
                        href={CONTACT_INSTAGRAM_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-tile"
                    >
                        <span className="contact-tile-icon" aria-hidden="true">
                            <Instagram size={19} />
                        </span>
                        <div>
                            <span className="contact-tile-label">Instagram</span>
                            <strong>{CONTACT_INSTAGRAM_HANDLE}</strong>
                        </div>
                    </a>
                </FadeInSection>
            </div>
        </section>

        {/* Mapa de ubicación */}
        <section className="section-sand map-section">
            <div className="page">
                <FadeInSection className="section-head">
                    <div>
                        <p className="kicker">Cómo llegar</p>
                        <h2 className="section-title">Encontranos en Ruta 54.</h2>
                    </div>
                    <a
                        href={CONTACT_MAPS_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link with-arrow"
                    >
                        <span>Ver ruta en Google Maps</span>
                        <ExternalLink size={15} aria-hidden="true" />
                    </a>
                </FadeInSection>

                <FadeInSection delay={0.08} className="map-shell">
                    <iframe
                        title="Mapa del establecimiento Chacinados La Marcelina en Ruta 54, Juan Lacaze"
                        src="https://maps.google.com/maps?q=Ruta%2054%20Km.%205200%2C%2070500%20Juan%20L.%20Lacaze%2C%20Departamento%20de%20Colonia&t=&z=16&ie=UTF8&iwloc=&output=embed"
                        className="map-frame"
                        loading="lazy"
                        allowFullScreen
                    />
                </FadeInSection>
            </div>
        </section>
    </main>
);

export default ContactPage;
