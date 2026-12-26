import { useState } from "react";
import type { FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const ENLACES = [
  { a: "/", texto: "Inicio", icono: "M3 11l9-8 9 8v10h-6v-6H9v6H3z", fin: true },
  { a: "/explorar", texto: "Explorar", icono: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { a: "/mi-lista", texto: "Mi lista", icono: "M6 3h12v18l-6-4-6 4z" },
];

export function Cabecera() {
  const navigate = useNavigate();
  const [texto, setTexto] = useState("");

  const buscar = (e: FormEvent) => {
    e.preventDefault();
    const q = texto.trim();
    navigate(q ? `/buscar?q=${encodeURIComponent(q)}` : "/buscar");
  };

  return (
    <header className="cabecera">
      <div className="contenedor cabecera__interior">
        <Link to="/" className="marca" aria-label="MAPE, ir al inicio">
          <span className="marca__logo">
            <img src={`${import.meta.env.BASE_URL}mape-logo.png`} alt="MAPE" />
          </span>
          <span className="marca__icono" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" focusable="false">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </Link>

        <nav className="nav" aria-label="Principal">
          {ENLACES.map((e) => (
            <NavLink
              key={e.a}
              to={e.a}
              end={e.fin}
              className={({ isActive }) => `nav__enlace${isActive ? " activo" : ""}`}
            >
              <svg className="nav__icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={e.icono} />
              </svg>
              {e.texto}
            </NavLink>
          ))}
        </nav>

        <form className="buscador" role="search" onSubmit={buscar}>
          <input
            className="buscador__campo"
            type="search"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Títulos, géneros…"
            aria-label="Buscar títulos y géneros"
          />
          <button type="submit" className="buscador__enviar" aria-label="Buscar">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path
                d="M16 16l4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </form>

        <NavLink to="/cuenta" className={({ isActive }) => `cuenta${isActive ? " activo" : ""}`}>
          <span className="cuenta__avatar" aria-hidden="true">
            M
          </span>
          Cuenta
        </NavLink>
      </div>
    </header>
  );
}
