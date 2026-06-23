import classes from "../styles/ItemEntrega.module.css";
import { useNavigate } from "react-router-dom";

const ItemEntrega = ({ id, iten, status }) => { 
    const navigate = useNavigate(); 

    const irParaReembolso = () => {
        navigate(`/reembolso/${id}`); 
    };

    // 1. Garante que a checagem seja feita em minúsculo para evitar bugs
    const statusNormalizado = status ? status.toLowerCase() : "";
    const isReembolso = statusNormalizado.includes("reembolso");

    // 2. Se for reembolso, adiciona a 5ª etapa na linha do tempo dinamicamente
    const etapas = isReembolso 
        ? ["Pedido Realizado", "Em separação", "A caminho", "Entregue", "Reembolso Solicitado"]
        : ["Pedido Realizado", "Em separação", "A caminho", "Entregue"];
    
    let indexAtual = 0;
    
    if (isReembolso) {
        indexAtual = 4; 
    } else {
        if (statusNormalizado.includes("pendente")) {
            indexAtual = 0; 
        } 
        else if (statusNormalizado.includes("separacao") || statusNormalizado.includes("separação")) {
            indexAtual = 1; 
        } 
        else if (statusNormalizado.includes("transporte") || statusNormalizado.includes("caminho") || statusNormalizado.includes("enviado")) {
            indexAtual = 2; 
        } 
        else if (statusNormalizado.includes("entregue")) {
            indexAtual = 3; 
        }
    }

    return (
        <div className={classes.dados}>
            
            {/* --- ANDAR DE CIMA: Item e Botão --- */}
            <div className={classes.andarSuperior}>
                <div className={classes.infoItem}>
                    <p><strong>Item:</strong> <span className={classes.nomeItem}>{iten}</span></p>
                </div>

                {/* O botão só aparece se o status for "entregue" */}
                {statusNormalizado === "entregue" && (
                    <button 
                        className={classes.botaoAcao} 
                        onClick={irParaReembolso} 
                    >
                        Solicitar Reembolso
                    </button>
                )}
            </div>

            {/* --- ANDAR DE BAIXO: Linha do Tempo (Status) --- */}
            <div className={classes.andarInferior}>
                <div className={classes.timeline}>
                    {etapas.map((etapa, index) => {
                        const concluido = index <= indexAtual;
                        return (
                            <div key={index} className={classes.etapaContainer}>
                                <div className={`${classes.etapa} ${concluido ? classes.concluido : ""}`}>
                                    <div className={classes.icone}>
                                        {concluido ? "✓" : "○"}
                                    </div>
                                    <div className={classes.textoEtapa}>
                                        <span>{etapa}</span>
                                    </div>
                                </div>
                                
                                {index < etapas.length - 1 && (
                                    <div className={`${classes.linhaConectora} ${index < indexAtual ? classes.linhaAtiva : ""}`}></div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
};

export default ItemEntrega;