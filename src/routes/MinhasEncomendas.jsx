import { useParams } from 'react-router-dom';
import '../App.css';
import Dadosfixo from '../componentes/Dadosfixo';
import Encomenda from '../componentes/Encomenda';

export default function MinhasEncomendas() {
  const { idUsuario } = useParams();

  return (
    <>
      <Dadosfixo idAtual={idUsuario} />
      <Encomenda idAtual={idUsuario} />
    </>
  );
}