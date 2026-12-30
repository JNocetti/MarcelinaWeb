import { Link } from 'react-router-dom';
import { media } from '../lib/media';

const highlights = [
    { name: 'Panceta ahumada', image: 'products/panceta-ahumada.png', tall: true },
    { name: 'Lomito ahumado', image: 'products/lomito-ahumado.png', tall: false },
    { name: 'Bondiola', image: 'products/bondiola.png', tall: false },
];

const Landing = () => {
    return (
        <>
            <hr className="rule" />
            <section className="band">
                <div className="split">
                    <h2>La mejor calidad, pensada para vos.</h2>
                    <div className="prose">
                        <p>
                            Productos que cumplen con los más altos estándares nacionales e internacionales, para que disfrutes sin preocupaciones.
                        </p>
                        <p>
                            Con el objetivo de estar cada vez más cerca, hay un local de venta al público con cortes premium y atención personalizada.
                        </p>
                        <Link className="text-link" to="/contacto">Conocer el establecimiento</Link>
                    </div>
                </div>
            </section>

            <section className="band" style={{ paddingTop: 0 }}>
                <div className="feature-grid">
                    {highlights.map((item) => (
                        <Link
                            key={item.name}
                            to="/productos"
                            className={`feature-link${item.tall ? ' tall' : ''}`}
                        >
                            <img src={media(item.image)} alt={item.name} loading="lazy" />
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <hr className="rule" />
            <section className="band">
                <div className="split">
                    <div>
                        <p className="kicker">Elaboración</p>
                        <h2>Carnes seleccionadas, recetas de la casa.</h2>
                    </div>
                    <div className="feature-grid duo">
                        <img src={media('products/salame-milan.png')} alt="Salame tipo Milán" loading="lazy" />
                        <img src={media('products/longaniza.png')} alt="Longaniza" loading="lazy" />
                    </div>
                </div>
            </section>
        </>
    );
};

export default Landing;
