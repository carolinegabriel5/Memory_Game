import Card from './components/Card.js';
import MemoryGame from './components/MemoryGame.js';
import novoJogo from './utils/novoJogo.js';

const dadosImagens = [
    { tipo: 'pri', img: '../src/assets/images/pri.png' },
    { tipo: 'lucas', img: '../src/assets/images/lucas.png' },
    { tipo: 'helder', img: '../src/assets/images/helder.png' },
    { tipo: 'gabi', img: '../src/assets/images/gabi.png' },
    { tipo: 'jef', img: '../src/assets/images/jef.png' },
    { tipo: 'gui', img: '../src/assets/images/gui.png' },
    { tipo: 'thay', img: '../src/assets/images/thay.png' },
    { tipo: 'NARI', img: '../src/assets/images/NARI.png' },
];

let cartasIniciais = novoJogo(8, dadosImagens);
let meuJogo = new MemoryGame(cartasIniciais);

const botoesDificuldade = document.querySelectorAll('#difficulty button');
botoesDificuldade.forEach(botao => {
    botao.addEventListener('click', () => {
        const totalCartas = Number(botao.getAttribute('data-level'));
        const cartas = novoJogo(totalCartas, dadosImagens);
        meuJogo = new MemoryGame(cartas);
        render();
    });
});

const btnNewGame = document.getElementById('new-game')!;

btnNewGame.onclick = () => {
    meuJogo.resetGame();
    render();
}

function render() {
    const tabuleiro = document.getElementById('cards')!;
    const movimentos =  document.getElementById('moves')!;
    const pairs =  document.getElementById('pairs')!;
    tabuleiro.innerHTML = '';
    movimentos.innerHTML = `Moves: ${meuJogo.getNumMovimentos()}`;
    pairs.innerHTML = `Pairs: ${meuJogo.getPares()}`;

    meuJogo.getCards().forEach(card => {
        const div = document.createElement('div');
        div.classList.add('imagem');
        
        const imagemSrc = card.isVisivel() ? card.getUrlImagem() : '../src/assets/images/cinza-escuro.png';
        
        div.innerHTML = `<img src="${imagemSrc}" class="imagem-div">`;
        div.onclick = async () => {
            meuJogo.selectCard(card);
            render(); 
            setTimeout(() => {
                render();
            }, 2100); 
        };
        tabuleiro.appendChild(div);
    });

}

render();