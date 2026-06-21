// ============================================================
// components/Card.jsx
// Componente reutilizável de Card.
// Responsabilidade: Parte 2
// ============================================================

import React from 'react';
import '../styles/Card.css';

/**
 * Card
 * @param {string}    titulo     - Título do card (opcional)
 * @param {ReactNode} children   - Conteúdo interno
 * @param {string}    className  - Classes extras (opcional)
 */
export default function Card({ titulo, children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {titulo && (
        <div className="card-header">
          <span className="card-eyebrow">—</span>
          <h3 className="card-titulo">{titulo}</h3>
        </div>
      )}
      <div className="card-corpo">
        {children}
      </div>
    </div>
  );
}
