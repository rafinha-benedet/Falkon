import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './App.css';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const buscarDados = async () => {
      try {
        const resUsuarios = await fetch("http://localhost:3000/usuarios");
        const resPedidos = await fetch("http://localhost:3000/pedidos");
        const resProdutos = await fetch("http://localhost:3000/produtos");

        setUsuarios(await resUsuarios.json());
        setPedidos(await resPedidos.json());
        setProdutos(await resProdutos.json());
        setCarregando(false);
      } catch (erro) {
        console.error("Erro ao buscar dados:", erro);
        setCarregando(false);
      }
    };
    buscarDados();
  }, []);

  const alterarStatus = async (pedidoId, novoStatus) => {
    try {
      const resposta = await fetch(`http://localhost:3000/pedidos/${pedidoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: novoStatus })
      });

      if (!resposta.ok) throw new Error("Falha");

      setPedidos(pedidosAnteriores => 
        pedidosAnteriores.map(pedido => 
          pedido.id === pedidoId ? { ...pedido, status: novoStatus } : pedido
        )
      );
    } catch (erro) {
      alert("Erro ao alterar o status.");
    }
  };

  if (carregando) return <p style={{ color: 'white', textAlign: 'center' }}>Carregando Painel...</p>;

  return (
    <div style={{ padding: '40px', color: 'white', maxWidth: '800px', margin: '0 auto' }}>
      
{/* ── CABEÇALHO DO PAINEL ── */}
      <header style={{ borderBottom: '1px solid #444', paddingBottom: '20px', marginBottom: '30px' }}>
        <div>
          <h1>Painel Administrativo</h1>
          <p>Gerenciamento geral de clientes e encomendas.</p>
        </div>
      </header>

      <div>
        {usuarios.map(usuario => {
          const pedidosDoUsuario = pedidos.filter(p => String(p.usuarioId) === String(usuario.id));

          return (
            <div key={usuario.id} style={{ backgroundColor: '#1e1e24', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #333' }}>
              
              {/* O BOTÃO AGORA FICA AQUI, AO LADO DO NOME DO USUÁRIO */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h2 style={{ margin: 0, color: '#00adb5' }}>
                  👤 {usuario.nome} <span style={{ fontSize: '14px', color: '#aaa' }}>({usuario.email})</span>
                </h2>
                <Link to={`/minhas-encomendas/${usuario.id}`}>
                  <button style={{ padding: '8px 15px', backgroundColor: '#00adb5', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Ver Área do Cliente ➦
                  </button>
                </Link>
              </div>

              {pedidosDoUsuario.length === 0 ? (
                <p style={{ color: '#888', fontStyle: 'italic' }}>Nenhum pedido registrado para este cliente.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {pedidosDoUsuario.map(pedido => {
                    const produtoInfo = produtos.find(p => String(p.id) === String(pedido.produtoId));
                    const nomeProduto = produtoInfo ? produtoInfo.nome : "Produto Desconhecido";

                    return (
                      <div key={pedido.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#2a2a35', padding: '15px', borderRadius: '5px' }}>
                        <div>
                          <strong>Pedido #{pedido.id}</strong>
                          <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#ccc' }}>Item: {nomeProduto}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <label style={{ fontSize: '14px', color: '#aaa' }}>Status:</label>
                          <select 
                            value={pedido.status} 
                            onChange={(e) => alterarStatus(pedido.id, e.target.value)}
                            style={{ padding: '8px', borderRadius: '4px', backgroundColor: '#444', color: 'white', border: 'none', outline: 'none', cursor: 'pointer' }}
                          >
                            <option value="pendente">pendente</option>
                            <option value="em separacao">Em separação</option>
                            <option value="em transporte">Em transporte</option>
                            <option value="entregue">Entregue</option>
                            <option value="reembolso_solicitado">Reembolso Solicitado</option>
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}