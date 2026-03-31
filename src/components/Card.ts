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

    public async virarCard(): Promise<void> {
        this.visivel = !this.visivel;
    }

    public estaVisivel(): boolean {
        return this.visivel;
    }

    public virarCardParaBaixo(): void {
        this.visivel = false;
    }

    public obterImagemCard(): string {
        if (this.estaVisivel()) {
            return this.urlImagem;
        }
        return '../src/assets/images/cinza-escuro.png';
    }

}