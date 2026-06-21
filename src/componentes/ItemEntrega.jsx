import classes from "./ItemEntrega.module.css"
import { useNavigate } from "react-router-dom";

const ItemEntrega = ({ id, iten, status }) => { 
    const navigate = useNavigate(); 

    const irParaProduto = () => {e
        navigate(`/item/${id}`); 
    };
    return (
        <div className={classes.dados}>
            <p><strong>Item:</strong> {iten}</p>
            <p><strong>Status:</strong> {status}</p>

            {status === "Entregue" && (
                <button 
                    className={classes.botaoAcao} 
                    onClick={irParaProduto} 
                >
                    Solicitar Reembolso
                </button>
            )}
        </div>
    )
}

export default ItemEntrega