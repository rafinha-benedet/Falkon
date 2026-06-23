import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, useParams } from 'react-router-dom'; // 1. Adicionado o useParams aqui!

import App from './App.jsx';
import MinhasEncomendas from './routes/MinhasEncomendas.jsx';
import Reembolso from './routes/Reembolso.jsx';
import { useFetch } from './hooks/useFetch';
import './index.css';

const ReembolsoComDados = () => {
  // 2. Pegamos o ID do pedido diretamente da URL
  const { pedidoId } = useParams(); 
  
  const { data: pedidosPuros } = useFetch("http://localhost:3000/pedidos");
  const { data: produtos } = useFetch("http://localhost:3000/produtos");
  
  const pedidosComProdutos = pedidosPuros && produtos 
    ? pedidosPuros.map(pedido => {
        const produtoEncontrado = produtos.find(p => String(p.id) === String(pedido.produtoId));
        return { ...pedido, produto: produtoEncontrado };
      })
    : null;
  
  const [usuario, setUsuario] = useState(null);

  // 3. A MÁGICA ACONTECE AQUI: Buscamos o usuário dinamicamente!
  useEffect(() => {
    if (pedidosPuros && pedidoId) {
      // Descobre quem é o dono do pedido que está na URL
      const pedidoAtual = pedidosPuros.find(p => String(p.id) === String(pedidoId));
      
      if (pedidoAtual) {
        // Faz o fetch buscando especificamente o dono do pedido (usuarioId)
        fetch(`http://localhost:3000/usuarios/${pedidoAtual.usuarioId}`)
          .then((resposta) => resposta.json())
          .then((dadosDoBanco) => setUsuario(dadosDoBanco))
          .catch((erro) => console.error("Erro ao buscar usuário:", erro));
      }
    }
  }, [pedidosPuros, pedidoId]); // Executa sempre que os pedidos carregarem ou a URL mudar

  const handleReembolsoConfirmado = (pedidoId, novoSaldo) => {
    setUsuario(prev => ({ ...prev, carteira_saldo: novoSaldo }));
    console.log(`Sucesso! Pedido ${pedidoId} | Novo Saldo: R$ ${novoSaldo}`);
  };

  return (
    <Reembolso
      pedidos={pedidosComProdutos} 
      usuario={usuario}
      onReembolsoConfirmado={handleReembolsoConfirmado}
    />
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
  },
  {
    path: "/minhas-encomendas/:idUsuario",
    element: <MinhasEncomendas />, 
  },
  {
    path: "/reembolso/:pedidoId",
    element: <ReembolsoComDados />, 
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode> 
    <RouterProvider router={router} />
  </StrictMode>
);