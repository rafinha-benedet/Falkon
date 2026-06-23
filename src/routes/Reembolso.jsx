// ============================================================
// routes/Reembolso.jsx
// Tela de Reembolso — exibe detalhes do pedido e confirma reembolso.
// Responsabilidade: Parte 2
// ============================================================

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../componentes/Card';
import Botao from '../componentes/Botao';
import Aviso from '../componentes/Aviso';
import '../styles/Reembolso.css';

const API_BASE = 'http://localhost:3000';

/**
 * Reembolso
 * Recebe o ID do pedido via URL params (/reembolso/:pedidoId).
 * Busca os dados do pedido e do usuário, confirma o reembolso.
 *
 * INTEGRAÇÃO COM PARTE 1:
 * - Espera receber pedidos (expandidos com produto) e usuario via Context ou props.
 * - Para rodar isolado, faz fetch direto da API.
 */
export default function Reembolso({ pedidos, usuario, onReembolsoConfirmado }) {
  const { pedidoId } = useParams();
  const navigate = useNavigate();

  const [confirmando, setConfirmando] = useState(false);
  const [confirmado, setConfirmado] = useState(false);
  const [erro, setErro] = useState(null);

  // Busca o pedido pelo ID da URL
  const pedido = pedidos?.find(p => String(p.id) === String(pedidoId));

  // ── Validações ──────────────────────────────────────────
  if (!pedidos || !usuario) {
    return (
      <div className="reembolso-loading">
        <div className="spinner" />
        <p>Carregando dados...</p>
      </div>
    );
  }

  if (!pedido) {
    return (
      <div className="reembolso-erro-estado">
        <Aviso tipo="erro">
          Pedido não encontrado. Volte e tente novamente.
        </Aviso>
        {/* 1. Usando navigate(-1) para simplesmente voltar à página anterior com segurança */}
        <Botao variante="ghost" onClick={() => navigate(-1)}>
          ← Voltar para Pedidos
        </Botao>
      </div>
    );
  }

  // Normalizado para minúsculo conforme o novo JSON
  if (pedido.status?.toLowerCase() !== 'entregue') {
    return (
      <div className="reembolso-erro-estado">
        <Aviso tipo="info">
          Este pedido não está disponível para reembolso.
          Apenas pedidos com status <strong>entregue</strong> podem ser reembolsados.
        </Aviso>
        {/* 2. Redirecionamento corrigido com o ID do usuário */}
        <Botao variante="ghost" onClick={() => navigate(`/minhas-encomendas/${usuario.id}`)}>
          ← Voltar para Pedidos
        </Botao>
      </div>
    );
  }

  // ── Lógica de Negócio — Confirmar Reembolso ─────────────
  const handleConfirmar = async () => {
    if (confirmando || confirmado) return;
    setConfirmando(true);
    setErro(null);

    try {
      // 1. Altera status do pedido para "reembolso_solicitado"
      const resPedido = await fetch(`${API_BASE}/pedidos/${pedido.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'reembolso_solicitado' }),
      });

      if (!resPedido.ok) throw new Error('Falha ao atualizar o pedido.');

      // 2. Devolve o valor integral ao saldo do usuário
      const novoSaldo = parseFloat((usuario.carteira_saldo + pedido.valor_pago).toFixed(2));

      // Rota de atualização do usuário
      const resUsuario = await fetch(`${API_BASE}/usuarios/${usuario.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carteira_saldo: novoSaldo }),
      });

      if (!resUsuario.ok) throw new Error('Falha ao atualizar o saldo.');

      // 3. Notifica a Parte 1 para atualizar o estado global
      if (onReembolsoConfirmado) {
        onReembolsoConfirmado(pedido.id, novoSaldo);
      }

      setConfirmado(true);

      // 3. Redirecionamento de sucesso corrigido com o ID do usuário
      setTimeout(() => navigate(`/minhas-encomendas/${usuario.id}`), 2500);

    } catch (err) {
      setErro(err.message);
    } finally {
      setConfirmando(false);
    }
  };

  // ── Formatações ──────────────────────────────────────────
  const precoFormatado = pedido.valor_pago?.toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL',
  });

  const saldoAtual = usuario.carteira_saldo?.toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL',
  });

  const saldoApos = (usuario.carteira_saldo + pedido.valor_pago).toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL',
  });

  const dataFormatada = new Date(pedido.data + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric',
  });

  // ── Render ───────────────────────────────────────────────
  return (
    <div className="reembolso-page">

      {/* Breadcrumb */}
      <nav className="reembolso-breadcrumb" aria-label="Navegação">
        <span>Minha Conta</span>
        <span>/</span>
        <span>Pedidos</span>
        <span>/</span>
        <span className="breadcrumb-ativo">Reembolso</span>
      </nav>

      <h1 className="reembolso-titulo">Solicitar Reembolso</h1>
      <p className="reembolso-subtitulo">
        Revise os detalhes antes de confirmar.
      </p>

      {/* Aviso de confirmado */}
      {confirmado && (
        <Aviso tipo="sucesso">
          ✓ Reembolso solicitado com sucesso! O valor foi creditado na sua carteira.
          Redirecionando...
        </Aviso>
      )}

      {/* Aviso de erro */}
      {erro && (
        <Aviso tipo="erro">
          {erro} Tente novamente.
        </Aviso>
      )}

      <div className="reembolso-grid">

        {/* ── Card de Detalhes do Pedido ── */}
        <Card titulo="Detalhes do Pedido">
          <div className="produto-corpo">
            {pedido.produto?.imagem && (
              <div className="produto-imagem-wrap">
                <img
                  src={pedido.produto.imagem}
                  alt={pedido.produto.nome}
                  className="produto-imagem"
                  onError={e => { e.target.style.display = 'none'; }}
                />
              </div>
            )}

            <div className="produto-info">
              <h2 className="produto-nome">{pedido.produto?.nome || 'Produto Indisponível'}</h2>
              <p className="produto-categoria">{pedido.produto?.categoria || 'Sem categoria'}</p>

              <div className="produto-detalhes">
                <div className="detalhe-linha">
                  <span className="detalhe-label">Nº do Pedido</span>
                  <span className="detalhe-valor mono">
                    #{String(pedido.id).padStart(5, '0')}
                  </span>
                </div>
                <div className="detalhe-linha">
                  <span className="detalhe-label">Data da Compra</span>
                  <span className="detalhe-valor">{dataFormatada}</span>
                </div>
                <div className="detalhe-linha">
                  <span className="detalhe-label">Valor Pago</span>
                  <span className="detalhe-valor detalhe-preco">{precoFormatado}</span>
                </div>
                <div className="detalhe-linha">
                  <span className="detalhe-label">Status</span>
                  <span className="detalhe-valor">
                    <span className="badge badge-entregue">✓ Entregue</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* ── Card de Resumo do Reembolso ── */}
        <Card titulo="Resumo do Reembolso">
          <div className="resumo-carteira">
            <div className="carteira-linha">
              <span>Saldo atual</span>
              <span className="mono">{saldoAtual}</span>
            </div>
            <div className="carteira-linha carteira-credito">
              <span>+ Crédito de reembolso</span>
              <span className="mono">+ {precoFormatado}</span>
            </div>
            <div className="carteira-divisor" />
            <div className="carteira-linha carteira-total">
              <span>Novo saldo</span>
              <span className="mono carteira-total-valor">{saldoApos}</span>
            </div>
          </div>

          <Aviso tipo="info">
            O valor será creditado imediatamente na sua Carteira Falkon e
            pode ser usado em futuras compras.
          </Aviso>

          <div className="resumo-acoes">
            {!confirmado ? (
              <Botao
                variante="primario"
                onClick={handleConfirmar}
                desabilitado={confirmando}
                larguraTotal
              >
                {confirmando ? 'Processando...' : '✓ Confirmar Reembolso'}
              </Botao>
            ) : (
              <div className="confirmado-badge">
                ✓ Reembolso Confirmado
              </div>
            )}

            {/* 4. Botão Cancelar corrigido com o ID do usuário */}
            <Botao
              variante="ghost"
              onClick={() => navigate(`/minhas-encomendas/${usuario.id}`)}
              desabilitado={confirmando || confirmado}
              larguraTotal
            >
              Cancelar
            </Botao>
          </div>
        </Card>

      </div>
    </div>
  );
}