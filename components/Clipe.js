"use client";

import { useState } from "react";

// Fachada do clipe: enquanto ninguem clica, a pagina carrega so a imagem.
// O player do YouTube so entra no DOM depois do clique, e ja tocando.
export default function Clipe({
  id,
  titulo,
  capa,
  alt,
}) {
  const [tocando, setTocando] = useState(false);

  if (tocando) {
    return (
      <div className="clipe-quadro tocando">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      className="clipe-quadro"
      onClick={() => setTocando(true)}
      aria-label={`Assistir ao clipe ${titulo}`}
    >
      <img className="clipe-capa" src={capa} alt={alt} />
      <span className="clipe-escuro" />
      <span className="clipe-play">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="clipe-duracao">Clipe oficial</span>
    </button>
  );
}
