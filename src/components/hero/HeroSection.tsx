import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { media } from '../../lib/media';
import { CATEGORY_META, PRODUCT_TYPES } from '../../data/products';
import { TricolorBars } from '../TricolorBars';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HeroSection = () => {
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const imageY = useTransform(scrollYProgress, [0, 1], [0, 34]);
    const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.045]);

    return (
        <section ref={heroRef} className="hero-stage">
            <div className="hero-inner">
                <div className="hero-copy">
                    <motion.div
                        className="hero-eyebrow"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                    >
                        <TricolorBars light />
                        <span>Juan Lacaze · Colonia, Uruguay</span>
                    </motion.div>

                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
                    >
                        La Marcelina, <em>sabores para disfrutar.</em>
                    </motion.h1>

                    <motion.p
                        className="hero-lede"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
                    >
                        Chacinados artesanales de elaboración propia, con carnes uruguayas seleccionadas.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
                    >
                        <Link to="/productos" className="btn btn-primary">
                            <span>Explorar productos</span>
                            <ArrowRight size={17} aria-hidden="true" className="btn-arrow" />
                        </Link>
                        <Link to="/contacto" className="btn btn-ghost-light">
                            Conocer el local
                        </Link>
                    </motion.div>
                </div>

                <motion.figure
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT_EXPO }}
                >
                    <div className="hero-media-frame">
                        <motion.img
                            src={media('hero/chorizo-parrilla.jpg')}
                            alt="Chorizo artesanal de Chacinados La Marcelina recién cortado en tabla de madera frente a las brasas"
                            style={{ y: imageY, scale: imageScale }}
                        />
                    </div>
                    <figcaption className="hero-caption">
                        <span>Receta tradicional · Elaboración propia</span>
                        <span>Industria Uruguaya</span>
                    </figcaption>
                </motion.figure>
            </div>

            <div className="hero-categories">
                <div className="hero-categories-inner">
                    {PRODUCT_TYPES.map((type, index) => {
                        const meta = CATEGORY_META[type];
                        return (
                            <motion.div
                                key={type}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.34 + index * 0.06,
                                    ease: EASE_OUT_EXPO,
                                }}
                            >
                                <Link
                                    to={`/productos?categoria=${type}`}
                                    className="hero-cat-link"
                                >
                                    <span
                                        className="cat-dot"
                                        style={{ backgroundColor: meta.color }}
                                        aria-hidden="true"
                                    />
                                    <span className="hero-cat-name">{meta.plural}</span>
                                    <ArrowRight size={14} aria-hidden="true" className="hero-cat-arrow" />
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
