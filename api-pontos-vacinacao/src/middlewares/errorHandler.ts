import { Request, Response, NextFunction } from "express";
import { NotFoundError } from "../utils/NotFoundError";

/**
 * Middleware global para tratamento de erros.
 * Captura erros lançados nos controllers e serviços e retorna uma resposta HTTP apropriada.
 * @param {any} err - O objeto de erro.
 * @param {Request} req - Objeto de requisição do Express.
 * @param {Response} res - Objeto de resposta do Express.
 * @param {NextFunction} next - Função para passar o controle para o próximo middleware.
 */
export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    // Loga o erro para fins de depuração no servidor
    console.error(err);

    // Erro de Recurso Não Encontrado (404)
    if (err instanceof NotFoundError) {
        return res.status(err.status).json({
            message: err.message,
            status: err.status,
        });
    }

    // Erros de validação do TSOA (se aplicável, para requisições inválidas)
    // O TSOA lança um erro com status 400 e nome 'ValidateError'
    if (err.status === 400 && err.name === "ValidateError") {
        return res.status(400).json({
            message: "Erro de validação na requisição.",
            details: err.fields, // Detalhes dos campos que falharam na validação
        });
    }

    // Erro de Servidor Interno (500) para erros não tratados
    const status = err.status || 500;
    const message = err.message || "Erro interno do servidor.";

    return res.status(status).json({
        message: message,
        status: status,
    });
};
