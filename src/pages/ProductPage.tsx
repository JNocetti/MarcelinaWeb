import { ProductSection } from '../components/ProductSection';
import MainNavBar from '../components/navbars/MainNavBar.tsx';

const ProductPage = () => {
    return (
        <main id="contenido">
            <MainNavBar />
            <ProductSection />
        </main>
    );
};

export default ProductPage;
