import Card from '../components/Card.js';

export type TCardImage = {
    tipo: string;
    img: string;
}

export default function novoJogo(totalCartas: number, dadosImagens: TCardImage[]) {
    const totalPares = totalCartas/2;
    
    const imagensSelecionadas = dadosImagens.slice(0, totalPares)
    
    const cartas = imagensSelecionadas.flatMap(item => [
        new Card(item.tipo, item.img),
        new Card(item.tipo, item.img),
    ]);
    return cartas;
}