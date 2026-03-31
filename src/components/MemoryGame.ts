import embaralhar from '../utils/embaralhar.js';
import Card from './Card.js';

export default class MemoryGame {
    protected cards!: Card[];
    private numMovimentos!: number;
    private cardSelecionado!: Card|null;
    private bloquearJogo!: boolean;

    constructor(cards: Card[]) {
        this.cards = cards;
        this.resetGame();
    }

    public resetGame(): void {
        this.embaralharCards();
        this.numMovimentos = 0;
        this.cardSelecionado = null;
        this.bloquearJogo = false;
        this.virarCard();
    }

    public getCards(): Card[] {
        return this.cards;
    }

    private cardsMatch(card1: Card, card2: Card): boolean {
        return card1.getTipo() === card2.getTipo();
    }

    public async selectCard(card: Card): Promise<void> {
        if(!card.isVisivel()) {
            if (!this.bloquearJogo) {
                if (this.cardSelecionado === null) {
                    this.cardSelecionado = card;
                    await card.virarCard();
                } else {
                    this.bloquearJogo = true;
                    await card.virarCard();
                    this.incrementaTotalNumMovimentos();
                    if (!this.cardsMatch(this.cardSelecionado, card)) {
                        await new Promise(resolve => setTimeout(resolve, 2000));
                        card.virarCardParaBaixo();
                        this.cardSelecionado.virarCardParaBaixo();
                    }
                    this.cardSelecionado = null;
                    this.bloquearJogo = false;
                }
            }
        }
    }

    public getNumMovimentos(): number {
        return this.numMovimentos;
    }

    private embaralharCards():void {
        this.cards = embaralhar(this.cards);
    }

    private incrementaTotalNumMovimentos(): void {
        this.numMovimentos += 1;
    }

    private virarCard(): void {
        this.cards.forEach((card: Card) => {
            card.virarCardParaBaixo();
        })
    }

   
}