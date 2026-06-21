import classes from "./Dadosfixo.module.css"
import { useFetch } from "../hooks/useFetch"

const Dadosfixo = () => {

    const { data: usuario } = useFetch("http://localhost:3000/usuario");

    return(
        <div>
            {usuario && (
                <div className={classes.info}>

                    <div>
                    <h2>Minhas Encomendas</h2>
                    </div>

                    <div className={classes.pessoal}>
                    <p>Nome: {usuario.nome}</p>
                    <p>Carteira: R$ {usuario.carteira}</p>
                    </div>
                    
                </div>
            )}
        </div>
    )
}

export default Dadosfixo