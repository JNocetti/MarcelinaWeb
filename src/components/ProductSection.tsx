import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../context/CartContext";
import { media } from "../lib/media";

export const products: Product[] = [
    {
        type: "Cocido",
        name: "Lomito Ahumado",
        img: "products/lomito-ahumado.png",
        ingredients:
            "carne suina, agua, sal, azúcar, nitrato de sodio (INS 251), nitrito de sodio (INS 250).",
    },
    {
        type: "Cocido",
        name: "Morcilla Dulce",
        img: "products/morcilla-dulce.png",
        ingredients:
            "cueros porcinos, carne porcina, sangre bovina, azúcar, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.",
    },
    {
        type: "Cocido",
        name: "Morcilla Salada",
        img: "products/morcilla-salada.png",
        ingredients:
            "cueros porcinos, carne porcina, sangre bovina, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.",
    },
    {
        type: "Cocido",
        name: "Paté de Hígado",
        img: "products/pate-higado.png",
        ingredients:
            "hígado vacuno, grasa de cerdo, fécula, sal, pimienta, ají, orégano, ajo en polvo, nuez moscada, ácido ascórbico (ins300).",
    },
    {
        type: "Fresco",
        name: "Chorizo Mezcla Hilo Blanco",
        img: "products/chorizo-hilo-blanco.png",
        ingredients:
            "carne vacuna, carne porcina, grasa porcina, fécula de maíz, sal, azúcar, pimienta, ajo, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).",
    },
    {
        type: "Fresco",
        name: "Chorizo Mezcla Especial",
        img: "products/chorizo-mezcla-especial.png",
        ingredients:
            "carne porcina, carne vacuna, grasa porcina, sal, azúcar, pimienta, ajo, ají, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).",
    },
    {
        type: "Fresco",
        name: "Chorizo Rellenito",
        img: "products/chorizo-rellenito.png",
        ingredients:
            "carne porcina, carne vacuna, grasa porcina, queso, morrón, aceituna, sal, azúcar, pimienta, ajo, ají, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).",
    },
    {
        type: "Fresco",
        name: "Salchicha Parrillera",
        img: "products/salchicha-parrillera.png",
        ingredients:
            "carne porcina, carne vacuna, grasa porcina, sal, azúcar, pimienta, ajo, ají, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).",
    },
    {
        type: "Seco",
        name: "Pipa Caserito",
        img: "products/pipa.png",
        ingredients:
            "carne vacuna, carne porcina, grasa porcina, sal, pimienta, azúcar, ajo, estabilizante (ins339I), antioxidante (ins300), conservador (ins251).",
    },
    {
        type: "Seco",
        name: "Salamin",
        img: "products/salamin.png",
        ingredients:
            "carne vacuna, carne porcina, grasa porcina, sal, pimienta, azúcar, ajo, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).",
    },
    {
        type: "Seco",
        name: "Jamón Crudo",
        img: "products/jamon-crudo.png",
        ingredients:
            "jamón de cerdo, sal, azúcar, pimienta, canela, clavo de olor, eritorbato de sodio (INS 316), nitrato de sodio (INS 250), nitrito de sodio (INS 251).",
    },
    {
        type: "Seco",
        name: "Longaniza",
        img: "products/longaniza.png",
        ingredients:
            "carne vacuna, carne porcina, grasa porcina, sal, azúcar, pimienta, ajo, anís, pimentón, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251), colorante (INS 120).",
    },
    {
        type: "Seco",
        name: "Salame Tipo Millán",
        img: "products/salame-milan.png",
        ingredients:
            "carne vacuna, carne porcina, grasa porcina, sal, estabilizante (INS 339i), pimienta, azúcar, ajo, antioxidante (INS 300), conservador (INS 251).",
    },
    {
        type: "Seco",
        name: "Bondiola",
        img: "products/bondiola.png",
        ingredients:
            "carne suina, sal, azúcar, pimienta, canela, clavo de olor, eritorbato de sodio (INS 316), nitrato de sodio (INS 250), nitrito de sodio (INS 251).",
    },
    {
        type: "Cocido",
        name: "Panceta Ahumada",
        img: "products/panceta-ahumada.png",
        ingredients:
            "panceta, agua, sal, azúcar, nitrato de sodio (INS 251), nitrito de sodio (INS 250).",
    },
    {
        type: "Cocido",
        name: "Morcilla dulce envasada",
        img: "products/morcilla-dulce.png",
        ingredients:
            "cueros porcinos, carne porcina, sangre bovina, azúcar, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.",
    },
    {
        type: "Cocido",
        name: "Morcilla salada envasada",
        img: "products/morcilla-salada.png",
        ingredients:
            "cueros porcinos, carne porcina, sangre bovina, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.",
    },
    {
        type: "Cocido",
        name: "Queso de Cerdo",
        img: "products/queso-de-cerdo.png",
        ingredients:
            "carne porcina, lengua vacuna, cueros porcinos, grasa porcina, sal, fécula, pimienta, ají, orégano, ajo en polvo, nuez moscada, ácido ascórbico (INS 300), nitrato de sodio (INS 251), nitrito de sodio (INS 250).",
    },
    {
        type: "Fresco",
        name: "Chorizo Colorado Especial",
        img: "products/chorizo-colorado.png",
        ingredients:
            "carne porcina, carne vacuna, grasa porcina, sal, azúcar, ajo, pimienta, ají, pimentón, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251), colorante (INS 120).",
    },
];

const groupByType = (items: Product[]) =>
    items.reduce((acc, item) => {
        (acc[item.type] = acc[item.type] || []).push(item);
        return acc;
    }, {} as Record<string, Product[]>);

const filters = ["Todos", "Cocido", "Fresco", "Seco"] as const;


export const ProductSection = () => {
    const { addItem } = useCart();
    const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
    const [quantities, setQuantities] = useState<Record<string, number>>({});
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    useEffect(() => {
        const initial: Record<string, number> = {};
        products.forEach((p) => {
            initial[p.name] = p.name
                .toLowerCase()
                .includes("envasada")
                ? 1
                : 0.1;
        });
        setQuantities(initial);
    }, []);

    const handleQuantityChange = (name: string, value: number) => {
        const isUnit = name.toLowerCase().includes("envasada");
        const qty = isUnit
            ? Math.max(1, Math.round(value))
            : Math.max(0.1, parseFloat(value.toFixed(1)));
        setQuantities((prev) => ({ ...prev, [name]: qty }));
    };

    const formatDisplay = (qty: number = 0.1, isUnit: boolean) => {
        if (isUnit) return `${qty} unid.`;
        if (qty < 1) return `${Math.round(qty * 1000)} gr.`;
        const [int, dec] = qty.toFixed(1).split(".");
        return dec === "0" ? `${int} kg` : `${int},${dec} kg`;
    };

    const grouped = groupByType(
        filter === "Todos"
            ? products
            : products.filter((p) => p.type === filter)
    );

    return (
        <section>
            <div className="catalog-head">
                <div>
                    <p className="kicker">Catálogo</p>
                    <h1>Productos</h1>
                </div>
                <p className="lede">Frescos, cocidos y secos. Elegí una cantidad y coordiná el pedido.</p>
            </div>
            <div className="filters" role="toolbar" aria-label="Filtrar productos">
                {filters.map((tipo) => (
                    <button
                        key={tipo}
                        type="button"
                        aria-pressed={filter === tipo}
                        onClick={() => setFilter(tipo)}
                    >
                        {tipo}
                    </button>
                ))}
            </div>
            <div className="product-grid">
                {Object.entries(grouped).map(([type, items]) => (
                    <div key={type} className="contents">
                        {filter === "Todos" && <h2 className="group-label">{type}</h2>}
                        {items.map((product) => (
                            <article key={product.name} className="product-card">
                                <button
                                    type="button"
                                    className="product-photo"
                                    onClick={() => setSelectedProduct(product)}
                                >
                                    <img
                                        src={media(product.img)}
                                        alt={product.name}
                                        loading="lazy"
                                    />
                                </button>
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-note">{product.type}</p>
                            </article>
                        ))}
                    </div>
                ))}
            </div>

            {selectedProduct && (
                <div className="overlay" role="presentation" onClick={() => setSelectedProduct(null)}>
                    <div
                        className="sheet"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="product-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <img src={media(selectedProduct.img)} alt="" />
                        <div className="sheet-body">
                            <button type="button" className="close-link" onClick={() => setSelectedProduct(null)}>
                                Cerrar
                            </button>
                            <p className="kicker">{selectedProduct.type}</p>
                            <h2 id="product-title">{selectedProduct.name}</h2>
                            <p>{selectedProduct.ingredients}</p>
                            <div className="qty-row">
                                <input
                                    type="number"
                                    aria-label="Cantidad"
                                    min={selectedProduct.name.toLowerCase().includes("envasada") ? 1 : 0.1}
                                    step={selectedProduct.name.toLowerCase().includes("envasada") ? 1 : 0.1}
                                    value={quantities[selectedProduct.name] ?? 0.1}
                                    onChange={(e) =>
                                        handleQuantityChange(selectedProduct.name, parseFloat(e.target.value))
                                    }
                                />
                                <span>
                                    {formatDisplay(
                                        quantities[selectedProduct.name],
                                        selectedProduct.name.toLowerCase().includes("envasada")
                                    )}
                                </span>
                            </div>
                            <button
                                type="button"
                                className="text-link"
                                onClick={() => {
                                    addItem(selectedProduct, quantities[selectedProduct.name] ?? 0.1);
                                    setSelectedProduct(null);
                                }}
                            >
                                Añadir al pedido
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};
