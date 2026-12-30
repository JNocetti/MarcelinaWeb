import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Plus, Check } from 'lucide-react';
import { useState } from 'react';
import { media } from '../lib/media';
import FadeInSection from './FadeInSection';
import { TricolorBars } from './TricolorBars';
import {
    CATEGORY_META,
    CONTACT_ADDRESS,
    CONTACT_PHONE_DISPLAY,
    CONTACT_PHONE_HREF,
    featuredProducts,
    isUnitProduct,
} from '../data/products';
import { useCart } from '../context/CartContext';

const PILLARS = [
    {
        index: '01',
        title: 'Carnes uruguayas',
        text: 'Materia prima de establecimientos seleccionados.',
    },
    {
        index: '02',
        title: 'Receta tradicional',
        text: 'Elaboración propia en frescos, cocidos y secos.',
    },
    {
        index: '03',
        title: 'Atención directa',
        text: 'Local propio en Ruta 54 y pedidos por WhatsApp.',
    },
];

const Landing = () => {
    const { addItem } = useCart();
    const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});

    const handleQuickAdd = (product: (typeof featuredProducts)[number]) => {
        addItem(product, isUnitProduct(product.name) ? 1 : 0.1);
        setAddedMap((prev) => ({ ...prev, [product.name]: true }));
        window.setTimeout(() => {
            setAddedMap((prev) => ({ ...prev, [product.name]: false }));
        }, 1400);
    };

    return (
        <>
            {/* Editorial breve con tabla de chacinados */}
            <section className="section-ivory">
                <div className="page editorial-split">
                    <FadeInSection className="editorial-copy">
                        <p className="kicker">
                            <TricolorBars />
                            <span>Tradición y calidad</span>
                        </p>
                        <h2 className="section-title">
                            La mejor calidad, <em>pensada para vos.</em>
                        </h2>
                        <p className="body-lead">
                            Carnes uruguayas seleccionadas y elaboración propia bajo los más altos estándares.
                        </p>
                        <div className="editorial-actions">
                            <Link to="/productos" className="btn btn-navy">
                                <span>Ver catálogo</span>
                                <ArrowRight size={16} aria-hidden="true" className="btn-arrow" />
                            </Link>
                            <Link to="/contacto" className="text-link">
                                Nuestra historia
                            </Link>
                        </div>
                    </FadeInSection>

                    <FadeInSection delay={0.1} className="board-showcase">
                        <figure className="board-frame">
                            <img
                                src={media('marcelinaHero2.png')}
                                alt="Tabla de chacinados y fiambres de Chacinados La Marcelina"
                                loading="lazy"
                            />
                        </figure>
                    </FadeInSection>
                </div>
            </section>

            {/* Selección destacada de productos */}
            <section className="section-sand">
                <div className="page">
                    <FadeInSection className="section-head">
                        <div>
                            <p className="kicker">Selección</p>
                            <h2 className="section-title">Clásicos de la casa.</h2>
                        </div>
                        <Link to="/productos" className="text-link with-arrow">
                            <span>Ver todos</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </FadeInSection>

                    <div className="featured-grid">
                        {featuredProducts.map((product, idx) => {
                            const meta = CATEGORY_META[product.type];
                            const added = Boolean(addedMap[product.name]);
                            return (
                                <FadeInSection key={product.name} delay={(idx % 3) * 0.05}>
                                    <article className="featured-card">
                                        <Link
                                            to={`/productos?categoria=${product.type}`}
                                            className={`studio-frame${product.img.includes('salame-milan') ? ' is-contain' : ''}`}
                                            aria-label={`Ver ${product.name} en el catálogo`}
                                        >
                                            <img
                                                src={media(product.img)}
                                                alt={product.name}
                                                loading="lazy"
                                            />
                                        </Link>
                                        <div className="featured-card-meta">
                                            <div>
                                                <span className="product-type-line">
                                                    <span
                                                        className="cat-dot"
                                                        style={{ backgroundColor: meta.color }}
                                                        aria-hidden="true"
                                                    />
                                                    {product.type}
                                                </span>
                                                <h3 className="product-title-sm">{product.name}</h3>
                                            </div>
                                            <button
                                                type="button"
                                                className={`quick-add-btn${added ? ' is-added' : ''}`}
                                                onClick={() => handleQuickAdd(product)}
                                                aria-label={`Agregar ${product.name} al pedido`}
                                            >
                                                {added ? (
                                                    <>
                                                        <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                                                        <span>Sumado</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Plus size={14} strokeWidth={2.3} aria-hidden="true" />
                                                        <span>Sumar</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </article>
                                </FadeInSection>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Banda institucional mínima en azul marino */}
            <section className="section-navy compact-navy">
                <div className="page">
                    <div className="pillars-grid clean">
                        {PILLARS.map((pillar, idx) => (
                            <FadeInSection key={pillar.index} delay={idx * 0.06} className="pillar-item">
                                <span className="pillar-index">{pillar.index}</span>
                                <h3>{pillar.title}</h3>
                                <p>{pillar.text}</p>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Local de venta al público — fachada real de noche */}
            <section className="section-dark">
                <div className="page storefront-split">
                    <FadeInSection className="storefront-media">
                        <figure className="storefront-frame">
                            <img
                                src={media('hero/local-noche.jpg')}
                                alt="Fachada nocturna del local Chacinados La Marcelina y Desosado en Juan Lacaze"
                                loading="lazy"
                            />
                        </figure>
                    </FadeInSection>

                    <FadeInSection delay={0.1} className="storefront-copy">
                        <p className="kicker light">Local propio</p>
                        <h2 className="section-title light">
                            Visitanos en Juan Lacaze.
                        </h2>

                        <ul className="storefront-facts">
                            <li>
                                <MapPin size={16} aria-hidden="true" />
                                <span>{CONTACT_ADDRESS}</span>
                            </li>
                            <li>
                                <Phone size={16} aria-hidden="true" />
                                <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_DISPLAY}</a>
                            </li>
                        </ul>

                        <div className="hero-actions">
                            <Link to="/contacto" className="btn btn-primary">
                                <span>Cómo llegar</span>
                                <ArrowRight size={16} aria-hidden="true" className="btn-arrow" />
                            </Link>
                        </div>
                    </FadeInSection>
                </div>
            </section>
        </>
    );
};

export default Landing;
