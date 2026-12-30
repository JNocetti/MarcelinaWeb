import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { isUnitProduct, formatQuantity } from '../data/products';

export interface Product {
    type: 'Cocido' | 'Fresco' | 'Seco';
    name: string;
    img: string;
    ingredients: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

interface CartToast {
    id: number;
    message: string;
}

interface CartContextType {
    cartItems: CartItem[];
    totalCount: number;
    toast: CartToast | null;
    dismissToast: () => void;
    addItem: (product: Product, quantity: number) => void;
    removeItem: (productName: string) => void;
    updateQuantity: (productName: string, quantity: number) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const normalizeLegacyName = (name: string): string => {
    if (name === 'Salame Tipo Millán') return 'Salame Tipo Milán';
    if (name === 'Salamin') return 'Salamín';
    return name;
};

const loadStoredCart = (): CartItem[] => {
    try {
        const stored = localStorage.getItem('cart');
        if (!stored) return [];
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) return [];
        return parsed
            .filter(
                (item): item is CartItem =>
                    item &&
                    item.product &&
                    typeof item.product.name === 'string' &&
                    typeof item.quantity === 'number' &&
                    Number.isFinite(item.quantity) &&
                    item.quantity > 0
            )
            .map((item) => ({
                ...item,
                product: {
                    ...item.product,
                    name: normalizeLegacyName(item.product.name),
                },
            }));
    } catch {
        return [];
    }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart);
    const [toast, setToast] = useState<CartToast | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem('cart', JSON.stringify(cartItems));
        } catch {
            // Ignora errores de cuota en navegación privada
        }
    }, [cartItems]);

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(null), 2800);
        return () => window.clearTimeout(timer);
    }, [toast]);

    const dismissToast = useCallback(() => setToast(null), []);

    const showToast = useCallback((message: string) => {
        setToast({ id: Date.now(), message });
    }, []);

    const addItem = useCallback(
        (product: Product, quantity: number) => {
            const unit = isUnitProduct(product.name);
            const safeQty = unit
                ? Math.max(1, Math.round(Number.isFinite(quantity) ? quantity : 1))
                : Math.max(0.1, parseFloat((Number.isFinite(quantity) ? quantity : 0.1).toFixed(1)));

            setCartItems((prev) => {
                const existing = prev.find((item) => item.product.name === product.name);
                if (existing) {
                    const updated = unit
                        ? Math.round(existing.quantity + safeQty)
                        : parseFloat((existing.quantity + safeQty).toFixed(1));
                    return prev.map((item) =>
                        item.product.name === product.name ? { ...item, quantity: updated } : item
                    );
                }
                return [...prev, { product, quantity: safeQty }];
            });

            showToast(`${product.name} (${formatQuantity(safeQty, unit)}) agregado al pedido`);
        },
        [showToast]
    );

    const removeItem = useCallback((productName: string) => {
        setCartItems((prev) => prev.filter((item) => item.product.name !== productName));
    }, []);

    const updateQuantity = useCallback((productName: string, quantity: number) => {
        if (!Number.isFinite(quantity)) return;
        const unit = isUnitProduct(productName);
        const safeQty = unit
            ? Math.max(1, Math.round(quantity))
            : Math.max(0.1, parseFloat(quantity.toFixed(1)));
        setCartItems((prev) =>
            prev.map((item) =>
                item.product.name === productName ? { ...item, quantity: safeQty } : item
            )
        );
    }, []);

    const clearCart = useCallback(() => setCartItems([]), []);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                totalCount: cartItems.length,
                toast,
                dismissToast,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
    return ctx;
};
