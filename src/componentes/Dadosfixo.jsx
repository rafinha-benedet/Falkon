import classes from "../styles/Dadosfixo.module.css";
import { useFetch } from "../hooks/useFetch";

const Dadosfixo = ({ idAtual }) => {
    const { data: usuario } = useFetch(`http://localhost:3000/usuarios/${idAtual}`);
    const { data: todosPedidos } = useFetch("http://localhost:3000/pedidos");

    const pedidos = todosPedidos 
        ? todosPedidos.filter(pedido => String(pedido.usuarioId) === String(idAtual)) 
        : [];

    const qtdEntregue = pedidos.filter(pedido => pedido.status === "entregue").length;
    const qtdEmAndamento = pedidos.filter(pedido => pedido.status !== "entregue").length;

    return (
        <div>
            {usuario && (
                <div className={classes.info}>
                    <div>
                        <h2>Minhas Encomendas</h2>
                    </div>

                    <div className={classes.pessoal}>
                        <p>Nome: {usuario.nome}</p>
                        <p>Carteira: R$ {usuario.carteira_saldo.toFixed(2)}</p>
                    </div>

                    <div className={classes.estatisticas}>
                        <span>📦 <strong>{qtdEmAndamento}</strong> em andamento</span>
                        <span>|</span>
                        <span>✅ <strong>{qtdEntregue}</strong> entregue</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dadosfixo;