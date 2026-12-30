import type { Product } from '../context/CartContext';

export const WHATSAPP_NUMBER = '59891685942';
export const CONTACT_PHONE_DISPLAY = '+598 9830 2056';
export const CONTACT_PHONE_HREF = 'tel:+59898302056';
export const CONTACT_EMAIL = 'lamarcelinajl@hotmail.com';
export const CONTACT_ADDRESS = 'Ruta 54, km 5,300, Juan Lacaze, Colonia';
export const CONTACT_INSTAGRAM_HANDLE = '@lamarcelinauy';
export const CONTACT_INSTAGRAM_URL = 'https://instagram.com/lamarcelinauy';
export const CONTACT_MAPS_URL =
    'https://maps.google.com/?q=Ruta+54+Km.+5200,+70500+Juan+L.+Lacaze,+Departamento+de+Colonia';

export const PRODUCT_TYPES = ['Cocido', 'Fresco', 'Seco'] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number];

export const CATEGORY_META: Record<
    ProductType,
    { label: string; plural: string; description: string; color: string; sampleImg: string }
> = {
    Cocido: {
        label: 'Cocido',
        plural: 'Cocidos',
        description: 'Ahumados y especialidades cocidas listas para picadas, cocina diaria y mesa.',
        color: '#1f5e9b',
        sampleImg: 'products/panceta-ahumada.png',
    },
    Fresco: {
        label: 'Fresco',
        plural: 'Frescos',
        description: 'Chorizos artesanales y salchicha parrillera pensados para la parrilla y el fuego.',
        color: '#c24155',
        sampleImg: 'products/chorizo-rellenito.png',
    },
    Seco: {
        label: 'Seco',
        plural: 'Secos',
        description: 'Curados tradicionales de sabor profundo, ideales para tablas y momentos compartidos.',
        color: '#a82332',
        sampleImg: 'products/jamon-crudo.png',
    },
};

export const isUnitProduct = (name: string) => name.toLowerCase().includes('envasada');

export const formatQuantity = (qty: number, unit: boolean): string => {
    if (qty == null || Number.isNaN(qty)) return '';
    if (unit) {
        const rounded = Math.max(1, Math.round(qty));
        return `${rounded} unid.`;
    }
    if (qty < 1) return `${Math.round(qty * 1000)} gr.`;
    const [whole, dec] = qty.toFixed(1).split('.');
    return dec === '0' ? `${whole} kg` : `${whole},${dec} kg`;
};

export const products: Product[] = [
    {
        type: 'Cocido',
        name: 'Lomito Ahumado',
        img: 'products/lomito-ahumado.png',
        ingredients:
            'carne suina, agua, sal, azúcar, nitrato de sodio (INS 251), nitrito de sodio (INS 250).',
    },
    {
        type: 'Cocido',
        name: 'Panceta Ahumada',
        img: 'products/panceta-ahumada.png',
        ingredients:
            'panceta, agua, sal, azúcar, nitrato de sodio (INS 251), nitrito de sodio (INS 250).',
    },
    {
        type: 'Cocido',
        name: 'Morcilla Dulce',
        img: 'products/morcilla-dulce.png',
        ingredients:
            'cueros porcinos, carne porcina, sangre bovina, azúcar, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.',
    },
    {
        type: 'Cocido',
        name: 'Morcilla Salada',
        img: 'products/morcilla-salada.png',
        ingredients:
            'cueros porcinos, carne porcina, sangre bovina, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.',
    },
    {
        type: 'Cocido',
        name: 'Morcilla dulce envasada',
        img: 'products/morcilla-dulce.png',
        ingredients:
            'cueros porcinos, carne porcina, sangre bovina, azúcar, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.',
    },
    {
        type: 'Cocido',
        name: 'Morcilla salada envasada',
        img: 'products/morcilla-salada.png',
        ingredients:
            'cueros porcinos, carne porcina, sangre bovina, cebolla, fécula de maíz, grasa porcina, sal, pimienta, ají, nuez moscada, ajo, orégano.',
    },
    {
        type: 'Cocido',
        name: 'Paté de Hígado',
        img: 'products/pate-higado.png',
        ingredients:
            'hígado vacuno, grasa de cerdo, fécula, sal, pimienta, ají, orégano, ajo en polvo, nuez moscada, ácido ascórbico (INS 300).',
    },
    {
        type: 'Cocido',
        name: 'Queso de Cerdo',
        img: 'products/queso-de-cerdo.png',
        ingredients:
            'carne porcina, lengua vacuna, cueros porcinos, grasa porcina, sal, fécula, pimienta, ají, orégano, ajo en polvo, nuez moscada, ácido ascórbico (INS 300), nitrato de sodio (INS 251), nitrito de sodio (INS 250).',
    },
    {
        type: 'Fresco',
        name: 'Chorizo Mezcla Hilo Blanco',
        img: 'products/chorizo-hilo-blanco.png',
        ingredients:
            'carne vacuna, carne porcina, grasa porcina, fécula de maíz, sal, azúcar, pimienta, ajo, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).',
    },
    {
        type: 'Fresco',
        name: 'Chorizo Mezcla Especial',
        img: 'products/chorizo-mezcla-especial.png',
        ingredients:
            'carne porcina, carne vacuna, grasa porcina, sal, azúcar, pimienta, ajo, ají, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).',
    },
    {
        type: 'Fresco',
        name: 'Chorizo Rellenito',
        img: 'products/chorizo-rellenito.png',
        ingredients:
            'carne porcina, carne vacuna, grasa porcina, queso, morrón, aceituna, sal, azúcar, pimienta, ajo, ají, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).',
    },
    {
        type: 'Fresco',
        name: 'Chorizo Colorado Especial',
        img: 'products/chorizo-colorado.png',
        ingredients:
            'carne porcina, carne vacuna, grasa porcina, sal, azúcar, ajo, pimienta, ají, pimentón, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251), colorante (INS 120).',
    },
    {
        type: 'Fresco',
        name: 'Salchicha Parrillera',
        img: 'products/salchicha-parrillera.png',
        ingredients:
            'carne porcina, carne vacuna, grasa porcina, sal, azúcar, pimienta, ajo, ají, orégano, nuez moscada, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).',
    },
    {
        type: 'Seco',
        name: 'Jamón Crudo',
        img: 'products/jamon-crudo.png',
        ingredients:
            'jamón de cerdo, sal, azúcar, pimienta, canela, clavo de olor, eritorbato de sodio (INS 316), nitrato de sodio (INS 250), nitrito de sodio (INS 251).',
    },
    {
        type: 'Seco',
        name: 'Bondiola',
        img: 'products/bondiola.png',
        ingredients:
            'carne suina, sal, azúcar, pimienta, canela, clavo de olor, eritorbato de sodio (INS 316), nitrato de sodio (INS 250), nitrito de sodio (INS 251).',
    },
    {
        type: 'Seco',
        name: 'Salame Tipo Milán',
        img: 'products/salame-milan.png',
        ingredients:
            'carne vacuna, carne porcina, grasa porcina, sal, estabilizante (INS 339i), pimienta, azúcar, ajo, antioxidante (INS 300), conservador (INS 251).',
    },
    {
        type: 'Seco',
        name: 'Longaniza',
        img: 'products/longaniza.png',
        ingredients:
            'carne vacuna, carne porcina, grasa porcina, sal, azúcar, pimienta, ajo, anís, pimentón, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251), colorante (INS 120).',
    },
    {
        type: 'Seco',
        name: 'Salamín',
        img: 'products/salamin.png',
        ingredients:
            'carne vacuna, carne porcina, grasa porcina, sal, pimienta, azúcar, ajo, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).',
    },
    {
        type: 'Seco',
        name: 'Pipa Caserito',
        img: 'products/pipa.png',
        ingredients:
            'carne vacuna, carne porcina, grasa porcina, sal, pimienta, azúcar, ajo, estabilizante (INS 339i), antioxidante (INS 300), conservador (INS 251).',
    },
];

export const featuredProducts = [
    products.find((p) => p.name === 'Jamón Crudo')!,
    products.find((p) => p.name === 'Bondiola')!,
    products.find((p) => p.name === 'Panceta Ahumada')!,
    products.find((p) => p.name === 'Lomito Ahumado')!,
    products.find((p) => p.name === 'Chorizo Colorado Especial')!,
    products.find((p) => p.name === 'Salame Tipo Milán')!,
];
