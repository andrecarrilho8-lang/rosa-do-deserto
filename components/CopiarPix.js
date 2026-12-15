"use client";

import { useState } from "react";

// Botao que copia um texto e avisa que copiou. Serve tanto para a chave
// quanto para o codigo do Pix copia e cola.
export default function CopiarPix({ texto, rotulo, variante = "cheio" }) {
  const [copiado, setCopiado] = useState(false);

  if (!texto) return null;

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copiar}
      className={`btn btn-${variante} btn-copiar${copiado ? " copiado" : ""}`}
    >
      {copiado ? (
        <>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          Copiado
        </>
      ) : (
        rotulo
      )}
    </button>
  );
}
