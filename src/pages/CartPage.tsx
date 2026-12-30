import MainNavBar from '../components/navbars/MainNavBar';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { products } from '../components/ProductSection';
import { media } from '../lib/media';

const WHATSAPP_NUMBER = '59891685942';

const CartPage = () => {
    const { cartItems, updateQuantity, removeItem, addItem } = useCart();
    const isUnit = (name: string) => name.toLowerCase().includes('envasada');

    const preserveScroll = (fn: () => void) => {
        const y = window.scrollY;
        fn();
        setTimeout(() => window.scrollTo(0, y), 0);
    };

    const formatDisplay = (qty: number, unit: boolean): string => {
        if (qty == null || isNaN(qty)) return '';
        if (unit) return `${Math.round(qty)} unid.`;
        if (qty < 1) return `${Math.round(qty * 1000)} gr.`;
        const [i, d] = qty.toFixed(1).split('.');
        return d === '0' ? `${i} kg` : `${i},${d} kg`;
    };

    const buildWhatsappMessage = () => {
        if (!cartItems.length) return '';
        const lines = cartItems.map(item => {
            const unit = isUnit(item.product.name);
            return `${item.product.name} (${formatDisplay(item.quantity, unit)})`;
        });
        return encodeURIComponent(`Hola, quisiera hacer un pedido:\n- ${lines.join('\n- ')}`);
    };

    const suggestions = products.filter(
        p => !cartItems.some(ci => ci.product.name === p.name)
    ).slice(0, 4);

    return (
        <main id="contenido" className="cart-page">
            <MainNavBar />
            <section className="catalog-head">
                <div>
                    <p className="kicker">Pedido</p>
                    <h1>Tu pedido</h1>
                </div>
            </section>

            {cartItems.length === 0 ? (
                <div className="empty-state">
                    <p>El pedido está vacío.</p>
                    <Link className="text-link" to="/productos">Ver productos</Link>
                </div>
            ) : (
                <>
                    <div className="cart-list">
                        {cartItems.map(item => {
                            const unit = isUnit(item.product.name);
                            return (
                                <article key={item.product.name} className="cart-line">
                                    <img className="cart-photo" src={media(item.product.img)} alt="" />
                                    <div>
                                        <h2 className="product-name">{item.product.name}</h2>
                                        <div className="qty-row">
                                            <input
                                                type="number"
                                                aria-label={`Cantidad de ${item.product.name}`}
                                                min={unit ? 1 : 0.1}
                                                step={unit ? 1 : 0.1}
                                                value={item.quantity}
                                                onChange={e =>
                                                    preserveScroll(() =>
                                                        updateQuantity(item.product.name, parseFloat(e.target.value))
                                                    )
                                                }
                                            />
                                            <span>{formatDisplay(item.quantity, unit)}</span>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        className="icon-button remove"
                                        onClick={() => preserveScroll(() => removeItem(item.product.name))}
                                    >
                                        Quitar
                                    </button>
                                </article>
                            );
                        })}
                    </div>
                    <div className="page" style={{ marginTop: '2rem' }}>
                        <a
                            className="text-link"
                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsappMessage()}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Coordinar por WhatsApp
                        </a>
                    </div>
                </>
            )}

            <section className="band">
                <div className="page">
                    <h2>También podés sumar</h2>
                </div>
                <div className="suggest-grid">
                    {suggestions.map(product => {
                        const unit = isUnit(product.name);
                        return (
                            <article key={product.name}>
                                <img src={media(product.img)} alt="" loading="lazy" />
                                <h3 className="product-name">{product.name}</h3>
                                <button
                                    type="button"
                                    className="add-line"
                                    onClick={() => preserveScroll(() => addItem(product, unit ? 1 : 0.1))}
                                >
                                    Añadir
                                </button>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
};

export default CartPage;
