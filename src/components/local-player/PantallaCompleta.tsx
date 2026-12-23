import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type Orientacion = { lock?: (o: string) => Promise<void>; unlock?: () => void };
const orientacion = () => window.screen.orientation as unknown as Orientacion | undefined;

/**
 * Envuelve el reproductor y lo lleva a pantalla completa. Donde el navegador no lo permite
 * (iPhone), ocupa toda la ventana con CSS. El video no se vuelve a montar al cambiar.
 */
export function PantallaCompleta({ children }: { children: ReactNode }) {
  const marco = useRef<HTMLDivElement>(null);
  const [completa, setCompleta] = useState(false);

  useEffect(() => {
    const alCambiar = () => {
      if (!document.fullscreenElement) setCompleta(false);
    };
    document.addEventListener("fullscreenchange", alCambiar);
    return () => document.removeEventListener("fullscreenchange", alCambiar);
  }, []);

  useEffect(() => {
    if (!completa) return;
    const salirConEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCompleta(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", salirConEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", salirConEscape);
      orientacion()?.unlock?.();
    };
  }, [completa]);

  const alternar = async () => {
    if (completa) {
      setCompleta(false);
      if (document.fullscreenElement) await document.exitFullscreen();
      return;
    }
    setCompleta(true);
    try {
      await marco.current?.requestFullscreen();
      await orientacion()?.lock?.("landscape");
    } catch {
      /* sin soporte: queda el modo a ventana completa */
    }
  };

  return (
    <div ref={marco} className={`marco${completa ? " es-completa" : ""}`}>
      {children}
      <button type="button" className="boton boton--suave marco__boton" onClick={() => void alternar()}>
        {completa ? "Salir de pantalla completa" : "Ver en pantalla completa"}
      </button>
    </div>
  );
}
