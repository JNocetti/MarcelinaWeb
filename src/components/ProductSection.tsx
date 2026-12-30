import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, Check, X, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../context/CartContext';
import { media } from '../lib/media';
import FadeInSection from './FadeInSection';
import { TricolorBars } from './TricolorBars';
import {
    CATEGORY_META,
    PRODUCT_TYPES,
    formatQuantity,
    isUnitProduct,
    products,
} from '../data/products';

export { products } from '../data/products';

const FILTERS = ['Todos', ...PRODUCT_TYPES] as const;
type FilterOption = (typeof FILTERS)[number];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const parseFilter = (param: string | null): FilterOption => {
    if (param === 'Cocido' || param === 'Fresco' || param === 'Seco') return param;
    return 'Todos';
};

export const ProductSection = () => {
    const { addItem } = useCart();
    const [searchParams, setSearchParams] = useSearchParams();
    const [filter, setFilter] = useState<FilterOption>(() =>
        parseFilter(searchParams.get('categoria'))
    );
    const [quantities, setQuantities] = useState<Record<string, number>>(() => {
        const initial: Record<string, number> = {};
        products.forEach((p) => {
            initial[p.name] = isUnitProduct(p.name) ? 1 : 0.1;
        });
        return initial;
    });
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const next = parseFilter(searchParams.get('categoria'));
        setFilter(next);
    }, [searchParams]);

    useEffect(() => {
        if (!selectedProduct) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedProduct(null);
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [selectedProduct]);

    const handleSelectFilter = (next: FilterOption) => {
        setFilter(next);
        if (next === 'Todos') {
            searchParams.delete('categoria');
            setSearchParams(searchParams, { replace: true });
        } else {
            setSearchParams({ categoria: next }, { replace: true });
        }
    };

    const updateQty = (name: string, nextValue: number) => {
        const unit = isUnitProduct(name);
        if (!Number.isFinite(nextValue)) return;
        const qty = unit
            ? Math.max(1, Math.round(nextValue))
            : Math.max(0.1, parseFloat(nextValue.toFixed(1)));
        setQuantities((prev) => ({ ...prev, [name]: qty }));
    };

    const stepQty = (name: string, delta: number) => {
        const unit = isUnitProduct(name);
        const current = quantities[name] ?? (unit ? 1 : 0.1);
        updateQty(name, unit ? current + delta : current + delta * 0.1);
    };

    const handleQuickAdd = (product: Product) => {
        const defaultQty = isUnitProduct(product.name) ? 1 : 0.1;
        addItem(product, defaultQty);
        setAddedMap((prev) => ({ ...prev, [product.name]: true }));
        window.setTimeout(() => {
            setAddedMap((prev) => ({ ...prev, [product.name]: false }));
        }, 1400);
    };

    const filteredProducts = useMemo(
        () => (filter === 'Todos' ? products : products.filter((p) => p.type === filter)),
        [filter]
    );

    const grouped = useMemo(() => {
        return filteredProducts.reduce<Record<string, Product[]>>((acc, item) => {
            (acc[item.type] = acc[item.type] || []).push(item);
            return acc;
        }, {});
    }, [filteredProducts]);

    return (
        <section className="catalog-page">
            <div className="catalog-banner">
                <div className="page catalog-banner-inner">
                    <div>
                        <p className="kicker">
                            <TricolorBars />
                            <span>Catálogo completo</span>
                        </p>
                        <h1 className="page-title">Productos</h1>
                        <p className="body-lead">
                            Frescos, cocidos y secos de elaboración propia. Sumá las cantidades que necesites y coordiná tu pedido directamente por WhatsApp.
                        </p>
                    </div>
                    <div className="catalog-summary-stat">
                        <strong>{filteredProducts.length}</strong>
                        <span>
                            {filter === 'Todos'
                                ? 'especialidades disponibles'
                                : `en línea ${CATEGORY_META[filter].plural.toLowerCase()}`}
                        </span>
                    </div>
                </div>
            </div>

            <div className="filter-bar-wrap">
                <div className="page filter-bar" role="tablist" aria-label="Filtrar por línea">
                    {FILTERS.map((tipo) => {
                        const active = filter === tipo;
                        const count =
                            tipo === 'Todos'
                                ? products.length
                                : products.filter((p) => p.type === tipo).length;
                        const dotColor = tipo === 'Todos' ? undefined : CATEGORY_META[tipo].color;

                        return (
                            <button
                                key={tipo}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                className={`filter-tab${active ? ' is-active' : ''}`}
                                onClick={() => handleSelectFilter(tipo)}
                            >
                                {dotColor && (
                                    <span
                                        className="cat-dot"
                                        style={{ backgroundColor: dotColor }}
                                        aria-hidden="true"
                                    />
                                )}
                                <span>{tipo === 'Todos' ? 'Todos' : CATEGORY_META[tipo].plural}</span>
                                <span className="filter-count">{count}</span>
                                {active && (
                                    <motion.span
                                        layoutId="catalog-filter-underline"
                                        className="filter-underline"
                                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="page catalog-content">
                {Object.entries(grouped).map(([type, items]) => {
                    const meta = CATEGORY_META[type as Product['type']];
                    return (
                        <div key={type} className="catalog-group">
                            <FadeInSection className="catalog-group-head">
                                <div className="catalog-group-title-row">
                                    <span
                                        className="cat-dot lg"
                                        style={{ backgroundColor: meta.color }}
                                        aria-hidden="true"
                                    />
                                    <h2>{meta.plural}</h2>
                                    <span className="catalog-group-count">{items.length}</span>
                                </div>
                                <p>{meta.description}</p>
                            </FadeInSection>

                            <div className="product-grid">
                                {items.map((product, idx) => {
                                    const unit = isUnitProduct(product.name);
                                    const added = Boolean(addedMap[product.name]);
                                    return (
                                        <FadeInSection
                                            key={product.name}
                                            delay={(idx % 3) * 0.05}
                                        >
                                            <article className="product-card">
                                                <button
                                                    type="button"
                                                    className="product-photo-btn"
                                                    onClick={() => setSelectedProduct(product)}
                                                    aria-label={`Ver detalle e ingredientes de ${product.name}`}
                                                >
                                                    <div className={`studio-frame${product.img.includes('salame-milan') ? ' is-contain' : ''}`}>
                                                        <img
                                                            src={media(product.img)}
                                                            alt={product.name}
                                                            loading="lazy"
                                                        />
                                                        {unit && (
                                                            <span className="product-badge">
                                                                Envasada
                                                            </span>
                                                        )}
                                                        <span className="photo-hover-pill" aria-hidden="true">
                                                            <Eye size={14} />
                                                            <span>Ver ficha</span>
                                                        </span>
                                                    </div>
                                                </button>

                                                <div className="product-card-body">
                                                    <h3 className="product-name">
                                                        <button
                                                            type="button"
                                                            className="product-name-btn"
                                                            onClick={() => setSelectedProduct(product)}
                                                        >
                                                            {product.name}
                                                        </button>
                                                    </h3>
                                                    <p className="product-unit">
                                                        {unit
                                                            ? 'Venta por unidad'
                                                            : 'Venta por peso · desde 100 gr.'}
                                                    </p>

                                                    <div className="product-card-actions">
                                                        <button
                                                            type="button"
                                                            className="detail-link-btn"
                                                            onClick={() => setSelectedProduct(product)}
                                                        >
                                                            Ingredientes
                                                        </button>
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
                                                </div>
                                            </article>
                                        </FadeInSection>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>

            <AnimatePresence>
                {selectedProduct && (() => {
                    const unit = isUnitProduct(selectedProduct.name);
                    const qty = quantities[selectedProduct.name] ?? (unit ? 1 : 0.1);
                    const meta = CATEGORY_META[selectedProduct.type];
                    return (
                        <motion.div
                            className="modal-overlay"
                            role="presentation"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            onClick={() => setSelectedProduct(null)}
                        >
                            <motion.div
                                className="modal-sheet"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="product-modal-title"
                                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 14, scale: 0.97 }}
                                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                                onClick={(event) => event.stopPropagation()}
                            >
                                <div className={`modal-media${selectedProduct.img.includes('salame-milan') ? ' is-contain' : ''}`}>
                                    <img
                                        src={media(selectedProduct.img)}
                                        alt={selectedProduct.name}
                                    />
                                    {unit && (
                                        <span className="product-badge modal-badge">
                                            Presentación envasada
                                        </span>
                                    )}
                                </div>

                                <div className="modal-body">
                                    <div className="modal-top">
                                        <span className="product-type-line">
                                            <span
                                                className="cat-dot"
                                                style={{ backgroundColor: meta.color }}
                                                aria-hidden="true"
                                            />
                                            {selectedProduct.type}
                                        </span>
                                        <button
                                            type="button"
                                            className="modal-close-btn"
                                            onClick={() => setSelectedProduct(null)}
                                            aria-label="Cerrar ficha de producto"
                                        >
                                            <X size={20} />
                                        </button>
                                    </div>

                                    <h2 id="product-modal-title" className="modal-title">
                                        {selectedProduct.name}
                                    </h2>

                                    <div className="modal-section">
                                        <p className="modal-label">Ingredientes</p>
                                        <p className="modal-ingredients">{selectedProduct.ingredients}</p>
                                    </div>

                                    <div className="modal-section">
                                        <p className="modal-label">
                                            {unit ? 'Unidades' : 'Cantidad aproximada (kg)'}
                                        </p>
                                        <div className="qty-control-row">
                                            <div className="qty-stepper">
                                                <button
                                                    type="button"
                                                    onClick={() => stepQty(selectedProduct.name, -1)}
                                                    aria-label="Disminuir cantidad"
                                                    disabled={unit ? qty <= 1 : qty <= 0.1}
                                                >
                                                    <Minus size={15} />
                                                </button>
                                                <input
                                                    type="number"
                                                    aria-label="Cantidad"
                                                    min={unit ? 1 : 0.1}
                                                    step={unit ? 1 : 0.1}
                                                    value={qty}
                                                    onChange={(e) =>
                                                        updateQty(
                                                            selectedProduct.name,
                                                            parseFloat(e.target.value)
                                                        )
                                                    }
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => stepQty(selectedProduct.name, 1)}
                                                    aria-label="Aumentar cantidad"
                                                >
                                                    <Plus size={15} />
                                                </button>
                                            </div>
                                            <span className="qty-formatted">
                                                {formatQuantity(qty, unit)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="modal-actions">
                                        <button
                                            type="button"
                                            className="btn btn-primary btn-block"
                                            onClick={() => {
                                                addItem(selectedProduct, qty);
                                                setSelectedProduct(null);
                                            }}
                                        >
                                            <Plus size={16} aria-hidden="true" />
                                            <span>Añadir al pedido · {formatQuantity(qty, unit)}</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })()}
            </AnimatePresence>
        </section>
    );
};
