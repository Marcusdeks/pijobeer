/**
 * MENÚ SUPERPUESTO AL JUEGO (pausa, victoria y derrota).
 *
 * Se pinta encima del canvas, oscureciéndolo. Es HTML y no dibujo del canvas
 * a propósito: los botones se pueden usar con ratón, con teclado (Tab/Enter)
 * y con lectores de pantalla, y se traducen como el resto de la web.
 *
 *   <GameOverlay variant="victory" title="¡VICTORIA!" subtitle="...">
 *     <Button variant="neon">Siguiente nivel</Button>
 *   </GameOverlay>
 *
 * Al aparecer, el foco pasa al primer botón: así se puede continuar con
 * Enter sin coger el ratón.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './GameOverlay.module.css';

interface GameOverlayProps {
  /** 'pause' = textos blancos; 'victory' = verde neón; 'gameover' = rojo (los dos, en letra pixel). */
  variant: 'pause' | 'victory' | 'gameover';
  title: string;
  /** Líneas de texto bajo el título (resumen, nivel desbloqueado...). */
  subtitle?: ReactNode;
  /** Los botones del menú. */
  children: ReactNode;
}

export function GameOverlay({ variant, title, subtitle, children }: GameOverlayProps) {
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    actionsRef.current?.querySelector<HTMLElement>('button, a')?.focus();
  }, []);

  return (
    // role="dialog": los lectores de pantalla anuncian el menú al aparecer
    <div className={`${styles.overlay} ${styles[variant]}`} role="dialog" aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
      <div className={styles.actions} ref={actionsRef}>
        {children}
      </div>
    </div>
  );
}
