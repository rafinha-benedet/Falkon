// ============================================================
// components/Botao.jsx
// Componente reutilizável de Botão.
// Responsabilidade: Parte 2
// ============================================================

import React from 'react';
import '../styles/Botao.css';

/**
 * Botao
 * @param {'primario'|'perigo'|'ghost'} variante   - Estilo visual
 * @param {Function}  onClick      - Handler de clique
 * @param {boolean}   desabilitado - Desabilita o botão
 * @param {boolean}   larguraTotal - Ocupa 100% da largura
 * @param {ReactNode} children     - Texto/ícone do botão
 */
export default function Botao({
  variante = 'primario',
  onClick,
  desabilitado = false,
  larguraTotal = false,
  children,
}) {
  return (
    <button
      className={`botao botao-${variante} ${larguraTotal ? 'botao-full' : ''}`}
      onClick={onClick}
      disabled={desabilitado}
      type="button"
    >
      {children}
    </button>
  );
}
