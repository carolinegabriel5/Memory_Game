import Card from './Card.js';

export default class MemoryGame {
    protected cards: Card[];
    private numMovimentos: number;
    private cardSelecionado: Card|null;
    private bloquearJogo: boolean;

    constructor(cards: Card[]) {
        this.cards = cards;
        this.numMovimentos = 0;
        this.cardSelecionado = null;
        this.bloquearJogo = false;
    }

   
}