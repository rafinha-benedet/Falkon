// ============================================================
// components/Aviso.jsx
// Componente reutilizável de Aviso/Alerta.
// Responsabilidade: Parte 2
// ============================================================

import React from 'react';
import '../styles/Aviso.css';

const ICONES = {
  sucesso: '✓',
  erro:    '✕',
  info:    'ℹ',
  aviso:   '⚠',
};

/**
 * Aviso
 * @param {'sucesso'|'erro'|'info'|'aviso'} tipo - Tipo visual do aviso
 * @param {ReactNode} children - Mensagem
 */
export default function Aviso({ tipo = 'info', children }) {
  return (
    <div className={`aviso aviso-${tipo}`} role="alert">
      <span className="aviso-icone" aria-hidden="true">
        {ICONES[tipo]}
      </span>
      <p className="aviso-texto">{children}</p>
    </div>
  );
}
