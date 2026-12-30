import { Link } from 'react-router-dom';
import { media } from '../../lib/media';

const HeroSection = () => {
    return (
        <section className="hero">
            <div className="reveal">
                <p className="kicker">Juan Lacaze</p>
                <h1>Chacinados de elaboración propia.</h1>
                <p className="lede">
                    Desde nuestros orígenes en Juan Lacaze, elaboramos chacinados con carnes uruguayas seleccionadas en establecimientos de excelencia.
                </p>
                <div className="hero-actions">
                    <Link className="text-link" to="/productos">Ver productos</Link>
                    <Link className="text-link quiet" to="/contacto">Contacto</Link>
                </div>
            </div>
            <figure className="hero-photo reveal">
                <img
                    src={media('products/jamon-crudo.png')}
                    alt="Jamón crudo de Chacinados La Marcelina"
                />
                <figcaption>Jamón crudo</figcaption>
            </figure>
        </section>
    );
};

export default HeroSection;
