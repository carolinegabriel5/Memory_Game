import embaralhar from '../utils/embaralhar.js';
import Card from './Card.js';

export default class MemoryGame {
    private cards!: Card[];
    private numMovimentos = 0;
    private cardSelecionado: Card | null = null;
    private bloquearJogo = false;
    private pares = 0;

    constructor(cards: Card[]) {
        this.cards = cards;
        this.resetarGame();
    }

    public resetarGame(): void {
        this.embaralharCards();
        this.numMovimentos = 0;
        this.cardSelecionado = null;
        this.bloquearJogo = false;
        this.pares = 0;
        this.virarTodosCard();
    }

    public getCards(): Card[] {
        return this.cards;
    }

    private verificacaoCorrespondenciaCards(card1: Card, card2: Card): boolean {
        return card1.getTipo() === card2.getTipo();
    }

    public async selecionaCard(card: Card): Promise<void> {
        if (card.estaVisivel() || this.bloquearJogo) return

        if (this.cardSelecionado === null) {
            this.cardSelecionado = card;
            card.virarCard();
            return;
        }

        this.bloqueiaJogo();
        card.virarCard();
        this.incrementaTotalNumMovimentos();

        await this.compararCards(card);

        this.cardSelecionado = null;
        this.desbloqueiaJogo();

        this.ganhouJogo(this.pares, this.cards.length);
    }

    public getNumMovimentos(): number {
        return this.numMovimentos;
    }

    public getPares(): number {
        return this.pares;
    }

    private ganhouJogo (pares: number, cards: number): void {
        if (pares === cards / 2) {
            setTimeout(() => {
                alert("Você ganhou!");
            }, 300);
        }
    }

    private async compararCards(card: Card) : Promise<void> {
        if (this.verificacaoCorrespondenciaCards(this.cardSelecionado!, card)) {
            this.incrementarPares(1);
            return;
        }
        await new Promise(resolve => setTimeout(resolve, 800));
        card.virarCardParaBaixo();
        this.cardSelecionado!.virarCardParaBaixo();
    }

    private incrementarPares(valor:number) : void {
        this.pares += valor;
    }

    private bloqueiaJogo(): void {
        this.bloquearJogo = true;
    }

    private desbloqueiaJogo(): void {
        this.bloquearJogo = false;
    }

    private embaralharCards():void {
        this.cards = embaralhar(this.cards);
    }

    private incrementaTotalNumMovimentos(): void {
        this.numMovimentos += 1;
    }

    private virarTodosCard(): void {
        this.cards.forEach((card: Card) => {
            card.virarCardParaBaixo();
        })
    }

   
}