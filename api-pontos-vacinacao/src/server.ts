/* This code snippet is setting up a Node.js server using Express framework. Here's a breakdown of what
each part of the code is doing: */
import "reflect-metadata";
import cors from "cors";
import express, { Request, Response, NextFunction } from "express";
import * as dotenv from "dotenv";
import { initializeDatabase } from "./database/data-source";
import { errorHandler } from "./middlewares/errorHandler";
import { RegisterRoutes } from "./routes/routes"; // Arquivo gerado pelo tsoa
import * as swaggerUi from "swagger-ui-express";

// Carrega as variáveis de ambiente
dotenv.config();

// Inicializa o Express
const app = express();

// Configurações básicas
app.use(express.json());
app.use(cors()); // Habilita o parsing de JSON no corpo das requisições

// Inicializa a conexão com o banco de dados
initializeDatabase();

// Rota de saúde (Health Check)
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "UP", service: "API de Pontos de Vacinação" });
});

// Configuração do Swagger UI
try {
  // O tsoa gera este arquivo. Ele será criado após a implementação dos controllers.
  const swaggerDocument = require("../swagger.json");
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (error) {
  // Apenas um aviso, pois o arquivo swagger.json ainda não existe.
  console.warn(
    "Aviso: Arquivo swagger.json não encontrado. Execute 'tsoa spec' após a implementação dos controllers."
  );
}

// Registro das rotas geradas pelo tsoa
// O arquivo src/routes/routes.ts será gerado pelo comando 'tsoa routes'
RegisterRoutes(app);

// Middleware de tratamento de erros deve ser o último a ser registrado
app.use(errorHandler);

// Inicia o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(
    `Documentação Swagger disponível em http://localhost:${PORT}/docs`
  );
});
