export default class Card {
    private tipo: string;
    private visivel: boolean;

    constructor(cardTipo: string) {
        this.tipo = cardTipo;
        this.visivel = false;
    }

    public getTipo(): string {
        return this.tipo;
    }

    public setTipo(tipo: string): void {
        this.tipo = this.tipo;
    }

    public async virarCard(): Promise<void> {
        this.visivel = !this.visivel;
    }

    public isVisivel(): boolean {
        return this.visivel;
    }

    public virarCardParaBaixo(): void {
        this.visivel = false;
    }
}