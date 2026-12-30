interface TricolorBarsProps {
    light?: boolean;
    className?: string;
}

/**
 * Motivo gráfico de las tres franjas presente en las etiquetas reales de Chacinados La Marcelina
 * (azul marino, rosa/coral y rojo carmesí).
 */
export const TricolorBars = ({ light = false, className = '' }: TricolorBarsProps) => (
    <span className={`tricolor-bars${light ? ' light' : ''} ${className}`.trim()} aria-hidden="true">
        <span />
        <span />
        <span />
    </span>
);
