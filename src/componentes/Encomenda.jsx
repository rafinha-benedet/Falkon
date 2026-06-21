import { useFetch } from "../hooks/useFetch"
import ItemEntrega from "./ItemEntrega"

const Encomenda = () => {

    const { data: entregas } = useFetch("http://localhost:3000/entregas");

    return(
        <div>
            {entregas && entregas.map(entrega => (
                <ItemEntrega 
                    key={entrega.id} 
                    iten={entrega.iten} 
                    status={entrega.status} 
                />
            ))}
        </div>
    )
}

export default Encomenda