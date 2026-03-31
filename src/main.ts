import Card from './components/Card.js';
import MemoryGame from './components/MemoryGame.js';

const dadosImagens = [
    { tipo: 'pri', img: '../public/images/pri.png' },
    { tipo: 'lucas', img: '../public/images/lucas.png' },
    { tipo: 'helder', img: '../public/images/helder.png' },
];

const cartas: Card[] = [];

dadosImagens.forEach(item => {
    cartas.push(new Card(item.tipo, item.img));
    cartas.push(new Card(item.tipo, item.img));
});

const meuJogo = new MemoryGame(cartas);

function render() {
    const tabuleiro = document.getElementById('cards')!;
    const movimentos =  document.getElementById('moves')!;
    tabuleiro.innerHTML = '';
    movimentos.innerHTML = `Moves: ${meuJogo.getNumMovimentos()}`;

    meuJogo.getCards().forEach(card => {
        const div = document.createElement('div');
        div.classList.add('imagem');
        
        const imagemSrc = card.isVisivel() ? card.getUrlImagem() : '../public/images/cinza-escuro.png';
        
        div.innerHTML = `<img src="${imagemSrc}" class="imagem-div">`;
        div.onclick = async () => {
            await meuJogo.selectCard(card);
            movimentos.innerHTML = `Moves: ${meuJogo.getNumMovimentos}`;
            render();
            
        };
        tabuleiro.appendChild(div);
    });
}

render();