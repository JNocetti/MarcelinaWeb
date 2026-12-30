import MainNavBar from '../components/navbars/MainNavBar';
import { media } from '../lib/media';

const ContactPage = () => (
    <main id="contenido">
        <MainNavBar />
        <section className="hero">
            <div>
                <p className="kicker">Contacto</p>
                <h1>El establecimiento, en Juan Lacaze.</h1>
                <p className="lede">
                    Ruta 54, km 5,300. Atención personalizada en el local de venta al público.
                </p>
            </div>
            <figure className="hero-photo">
                <img src={media('products/queso-de-cerdo.png')} alt="Queso de cerdo de La Marcelina" />
            </figure>
        </section>
        <hr className="rule" />
        <section className="band">
            <div className="split">
                <div className="prose">
                    <h2>Origen</h2>
                    <p>
                        Desde nuestros orígenes en Juan Lacaze, nos especializamos en la elaboración de productos chacinados, seleccionando cuidadosamente las mejores carnes uruguayas provenientes de establecimientos de excelencia.
                    </p>
                    <p>
                        Con el objetivo de estar cada vez más cerca de nuestros consumidores, inauguramos un local de venta al público que ofrece cortes premium y atención personalizada. Nuestra meta es liderar el mercado de chacinados y cortes de alta calidad, cumpliendo con los más altos estándares, tanto a nivel nacional como internacional.
                    </p>
                </div>
                <ul className="contact-list">
                    <li><a href="mailto:lamarcelinajl@hotmail.com">lamarcelinajl@hotmail.com</a></li>
                    <li><a href="tel:+59898302056">+598 9830 2056</a></li>
                    <li>Ruta 54, km 5,300, Juan Lacaze</li>
                    <li><a href="https://instagram.com/lamarcelinauy" target="_blank" rel="noreferrer">Instagram @lamarcelinauy</a></li>
                </ul>
            </div>
        </section>
        <section className="page" style={{ paddingBottom: '4rem' }}>
            <iframe
                title="Mapa del establecimiento en Ruta 54, Juan Lacaze"
                src="https://maps.google.com/maps?q=Ruta%2054%20Km.%205200%2C%2070500%20Juan%20L.%20Lacaze%2C%20Departamento%20de%20Colonia&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="map-frame"
                loading="lazy"
            />
        </section>
    </main>
);

export default ContactPage;
