import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { City } from "../entities/City";
import { VaccinationPoint } from "../entities/VaccinationPoint";

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

/**
 * Configuração da fonte de dados (DataSource) do TypeORM.
 * Esta configuração é usada para conectar ao banco de dados PostgreSQL
 * e gerenciar entidades, migrations e seeds.
 */
export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    synchronize: false, // Deve ser 'false' em produção. Usamos migrations.
    logging: false,
    entities: [City, VaccinationPoint], // Lista de entidades do projeto
    migrations: ["src/migrations/*.ts"], // Caminho para os arquivos de migration
    subscribers: [],
});

/**
 * Função para inicializar a conexão com o banco de dados.
 * @returns {Promise<void>}
 */
export const initializeDatabase = async (): Promise<void> => {
    try {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
            console.log("Conexão com o banco de dados estabelecida com sucesso.");
        }
    } catch (error) {
        console.error("Erro ao inicializar o banco de dados:", error);
        // Em um projeto real, você pode querer lançar o erro ou encerrar o processo.
    }
};
