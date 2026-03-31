export default class Card {
    private tipo: string;
    private urlImagem: string;
    private visivel: boolean;

    constructor(cardTipo: string, urlImagem: string) {
        this.tipo = cardTipo;
        this.urlImagem = urlImagem;
        this.visivel = false;
    }

    public getTipo(): string {
        return this.tipo;
    }
    
    public getUrlImagem(): string {
        return this.urlImagem;
    }

    public setTipo(tipo: string): void {
        this.tipo = tipo;
    }

    public virarCard(): void {
        this.visivel = !this.visivel;
    }

    public isVisivel(): boolean {
        return this.visivel;
    }

    public virarCardParaBaixo(): void {
        this.visivel = false;
    }
}