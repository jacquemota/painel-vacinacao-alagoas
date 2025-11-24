/**
 * Classe de erro customizada para representar um recurso não encontrado (HTTP 404).
 * Usada nos Services para sinalizar que a busca por um ID falhou.
 */
export class NotFoundError extends Error {
    /**
     * Código de status HTTP associado ao erro.
     */
    public status: number = 404;

    /**
     * Construtor da classe NotFoundError.
     * @param {string} message - Mensagem de erro.
     */
    constructor(message: string) {
        super(message);
        this.name = "NotFoundError";
        // Mantém o protótipo correto para instâncias de erro
        Object.setPrototypeOf(this, NotFoundError.prototype);
    }
}
