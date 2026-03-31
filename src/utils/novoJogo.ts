import Card from '../components/Card.js';

export default function novoJogo(totalCartas: number, dadosImagens: any[]) {
    
    const cartas: Card[] = [];
    const totalPares = totalCartas/2;
    
    const imagensSelecionadas = dadosImagens.slice(0, totalPares)
    
    
    imagensSelecionadas.forEach(item => {
        cartas.push(new Card(item.tipo, item.img));
        cartas.push(new Card(item.tipo, item.img));
    });

    return cartas;
}