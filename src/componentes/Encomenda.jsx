import { useFetch } from "../hooks/useFetch";
import ItemEntrega from "./ItemEntrega";

const Encomenda = ({ idAtual }) => {
    const { data: todosPedidos } = useFetch("http://localhost:3000/pedidos");
    const { data: produtos } = useFetch("http://localhost:3000/produtos");

    // Filtra os pedidos do usuário atual
    const pedidosDoUsuario = todosPedidos 
        ? todosPedidos.filter(pedido => String(pedido.usuarioId) === String(idAtual)) 
        : [];

    return(
        <div style={{ marginTop: "20px" }}>
            
            {/* 1. ESTADO DE CARREGAMENTO */}
            {(!todosPedidos || !produtos) && (
                <p style={{ color: "white", textAlign: "center" }}>⏳ Carregando dados...</p>
            )}

            {/* 2. ESTADO VAZIO (Nenhum pedido encontrado) */}
            {todosPedidos && produtos && pedidosDoUsuario.length === 0 && (
                <div style={{ 
                    textAlign: "center", 
                    padding: "40px 20px", 
                    backgroundColor: "#1e1e24", 
                    borderRadius: "8px", 
                    border: "1px dashed #444",
                    marginTop: "20px"
                }}>
                    <h3 style={{ margin: "0 0 10px 0", color: "#00adb5" }}>📦 Nenhuma encomenda por aqui!</h3>
                    <p style={{ margin: 0, color: "#aaa" }}>Este cliente ainda não possui nenhum pedido registrado no sistema.</p>
                </div>
            )}

            {/* 3. LISTAGEM DE PEDIDOS (Quando existe pelo menos 1) */}
            {todosPedidos && produtos && pedidosDoUsuario.length > 0 && pedidosDoUsuario.map(pedido => {
                
                const produtoEncontrado = produtos.find(p => String(p.id) === String(pedido.produtoId));
                
                return (
                    <ItemEntrega 
                        key={pedido.id} 
                        id={pedido.id}       
                        iten={produtoEncontrado ? produtoEncontrado.nome : "Produto Indisponível"} 
                        status={pedido.status} 
                    />
                );
            })}
            
        </div>
    );
};

export default Encomenda;