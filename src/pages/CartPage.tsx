import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus,
    Minus,
    Trash2,
    MessageCircle,
    ArrowRight,
    ShoppingBag,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { media } from '../lib/media';
import FadeInSection from '../components/FadeInSection';
import { TricolorBars } from '../components/TricolorBars';
import {
    CATEGORY_META,
    WHATSAPP_NUMBER,
    formatQuantity,
    isUnitProduct,
    products,
} from '../data/products';

const SUGGEST_PAGE_SIZE = 4;

const CartPage = () => {
    const { cartItems, updateQuantity, removeItem, addItem, clearCart } = useCart();
    const [confirmClear, setConfirmClear] = useState(false);
    const [suggestPage, setSuggestPage] = useState(0);

    const buildWhatsappMessage = () => {
        if (!cartItems.length) return '';
        const lines = cartItems.map((item) => {
            const unit = isUnitProduct(item.product.name);
            return `${item.product.name} (${formatQuantity(item.quantity, unit)})`;
        });
        return encodeURIComponent(
            `Hola, quisiera hacer un pedido en Chacinados La Marcelina:\n- ${lines.join('\n- ')}`
        );
    };

    const stepItem = (name: string, current: number, delta: number) => {
        const unit = isUnitProduct(name);
        updateQuantity(name, unit ? current + delta : current + delta * 0.1);
    };

    const suggestions = useMemo(
        () => products.filter((p) => !cartItems.some((ci) => ci.product.name === p.name)),
        [cartItems]
    );

    const totalSuggestPages = Math.max(1, Math.ceil(suggestions.length / SUGGEST_PAGE_SIZE));
    const safePage = Math.min(suggestPage, totalSuggestPages - 1);
    const visibleSuggestions = suggestions.slice(
        safePage * SUGGEST_PAGE_SIZE,
        safePage * SUGGEST_PAGE_SIZE + SUGGEST_PAGE_SIZE
    );

    return (
        <main id="contenido" className="cart-page-wrap">
            <div className="catalog-banner">
                <div className="page catalog-banner-inner">
                    <div>
                        <p className="kicker">
                            <TricolorBars />
                            <span>Gestión del pedido</span>
                        </p>
                        <h1 className="page-title">Tu pedido</h1>
                        <p className="body-lead">
                            Revisá los productos y cantidades seleccionadas. Cuando estés listo, envianos el detalle por WhatsApp para coordinar retiro o entrega.
                        </p>
                    </div>
                    {cartItems.length > 0 && (
                        <div className="catalog-summary-stat">
                            <strong>{cartItems.length}</strong>
                            <span>{cartItems.length === 1 ? 'producto' : 'productos'}</span>
                        </div>
                    )}
                </div>
            </div>

            <section className="page cart-content">
                {cartItems.length === 0 ? (
                    <FadeInSection className="cart-empty">
                        <div className="cart-empty-icon" aria-hidden="true">
                            <ShoppingBag size={28} strokeWidth={1.6} />
                        </div>
                        <h2>Tu pedido está vacío</h2>
                        <p>
                            Recorré nuestro catálogo de chacinados frescos, cocidos y secos para ir sumando tus favoritos.
                        </p>
                        <Link to="/productos" className="btn btn-primary">
                            <span>Explorar productos</span>
                            <ArrowRight size={16} aria-hidden="true" className="btn-arrow" />
                        </Link>
                    </FadeInSection>
                ) : (
                    <div className="cart-layout">
                        <div className="cart-items-col">
                            <div className="cart-list-head">
                                <span>Productos seleccionados</span>
                                {confirmClear ? (
                                    <span className="clear-confirm">
                                        <span>¿Vaciar pedido?</span>
                                        <button
                                            type="button"
                                            className="clear-confirm-yes"
                                            onClick={() => {
                                                clearCart();
                                                setConfirmClear(false);
                                            }}
                                        >
                                            Sí, vaciar
                                        </button>
                                        <button
                                            type="button"
                                            className="clear-confirm-no"
                                            onClick={() => setConfirmClear(false)}
                                        >
                                            Cancelar
                                        </button>
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        className="clear-link"
                                        onClick={() => setConfirmClear(true)}
                                    >
                                        Vaciar pedido
                                    </button>
                                )}
                            </div>

                            <div className="cart-list">
                                {cartItems.map((item) => {
                                    const unit = isUnitProduct(item.product.name);
                                    const meta = CATEGORY_META[item.product.type];
                                    return (
                                        <article key={item.product.name} className="cart-line">
                                            <div className={`cart-thumb studio-frame${item.product.img.includes('salame-milan') ? ' is-contain' : ''}`}>
                                                <img
                                                    src={media(item.product.img)}
                                                    alt={item.product.name}
                                                />
                                            </div>

                                            <div className="cart-item-info">
                                                <span className="product-type-line">
                                                    <span
                                                        className="cat-dot"
                                                        style={{ backgroundColor: meta.color }}
                                                        aria-hidden="true"
                                                    />
                                                    {item.product.type}
                                                </span>
                                                <h2 className="cart-item-name">{item.product.name}</h2>
                                                <div className="qty-control-row compact">
                                                    <div className="qty-stepper">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                stepItem(item.product.name, item.quantity, -1)
                                                            }
                                                            aria-label={`Disminuir cantidad de ${item.product.name}`}
                                                            disabled={
                                                                unit ? item.quantity <= 1 : item.quantity <= 0.1
                                                            }
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <input
                                                            type="number"
                                                            aria-label={`Cantidad de ${item.product.name}`}
                                                            min={unit ? 1 : 0.1}
                                                            step={unit ? 1 : 0.1}
                                                            value={item.quantity}
                                                            onChange={(e) =>
                                                                updateQuantity(
                                                                    item.product.name,
                                                                    parseFloat(e.target.value)
                                                                )
                                                            }
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                stepItem(item.product.name, item.quantity, 1)
                                                            }
                                                            aria-label={`Aumentar cantidad de ${item.product.name}`}
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <span className="qty-formatted">
                                                        {formatQuantity(item.quantity, unit)}
                                                    </span>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                className="cart-remove-btn"
                                                onClick={() => removeItem(item.product.name)}
                                                aria-label={`Quitar ${item.product.name} del pedido`}
                                            >
                                                <Trash2 size={17} />
                                                <span>Quitar</span>
                                            </button>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>

                        <aside className="cart-summary-card" aria-label="Resumen del pedido">
                            <TricolorBars light />
                            <h2 className="cart-summary-title">Resumen</h2>

                            <ul className="cart-summary-list">
                                {cartItems.map((item) => {
                                    const unit = isUnitProduct(item.product.name);
                                    return (
                                        <li key={item.product.name}>
                                            <span>{item.product.name}</span>
                                            <strong>{formatQuantity(item.quantity, unit)}</strong>
                                        </li>
                                    );
                                })}
                            </ul>

                            <p className="cart-summary-note">
                                Confirmamos disponibilidad, peso final y horario de retiro o entrega directamente por WhatsApp.
                            </p>

                            <a
                                className="btn btn-whatsapp btn-block"
                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsappMessage()}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <MessageCircle size={18} aria-hidden="true" />
                                <span>Coordinar por WhatsApp</span>
                            </a>

                            <Link to="/productos" className="cart-continue-link">
                                Seguir explorando productos
                            </Link>
                        </aside>
                    </div>
                )}
            </section>

            {suggestions.length > 0 && (
                <section className="section-sand">
                    <div className="page">
                        <div className="section-head">
                            <div>
                                <p className="kicker">Completá tu tabla</p>
                                <h2 className="section-title">También podés sumar</h2>
                            </div>
                            {totalSuggestPages > 1 && (
                                <div className="suggest-pager">
                                    <button
                                        type="button"
                                        onClick={() => setSuggestPage((p) => Math.max(0, p - 1))}
                                        disabled={safePage === 0}
                                        aria-label="Ver sugerencias anteriores"
                                    >
                                        <ChevronLeft size={18} />
                                    </button>
                                    <span>
                                        {safePage + 1} / {totalSuggestPages}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSuggestPage((p) => Math.min(totalSuggestPages - 1, p + 1))
                                        }
                                        disabled={safePage >= totalSuggestPages - 1}
                                        aria-label="Ver más sugerencias"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="suggest-grid">
                            {visibleSuggestions.map((product) => {
                                const unit = isUnitProduct(product.name);
                                const meta = CATEGORY_META[product.type];
                                return (
                                    <article key={product.name} className="suggest-card">
                                        <div className={`studio-frame${product.img.includes('salame-milan') ? ' is-contain' : ''}`}>
                                            <img
                                                src={media(product.img)}
                                                alt={product.name}
                                                loading="lazy"
                                            />
                                            {unit && (
                                                <span className="product-badge">Envasada</span>
                                            )}
                                        </div>
                                        <div className="suggest-card-body">
                                            <span className="product-type-line">
                                                <span
                                                    className="cat-dot"
                                                    style={{ backgroundColor: meta.color }}
                                                    aria-hidden="true"
                                                />
                                                {product.type}
                                            </span>
                                            <h3 className="product-title-sm">{product.name}</h3>
                                            <button
                                                type="button"
                                                className="quick-add-btn"
                                                onClick={() => addItem(product, unit ? 1 : 0.1)}
                                            >
                                                <Plus size={14} strokeWidth={2.3} aria-hidden="true" />
                                                <span>Sumar</span>
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
};

export default CartPage;
