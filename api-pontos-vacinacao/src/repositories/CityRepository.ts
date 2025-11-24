import { AppDataSource } from "../database/data-source";
import { City } from "../entities/City";

/**
 * Repositório para operações de acesso a dados da entidade City.
 * Utiliza o padrão Repository do TypeORM para abstrair a interação com o banco de dados.
 */
export const CityRepository = AppDataSource.getRepository(City).extend({
    /**
     * Busca todas as cidades, ordenadas pelo nome.
     * @returns {Promise<City[]>} Lista de cidades.
     */
    findAllCities(): Promise<City[]> {
        return this.find({
            order: {
                name: "ASC",
            },
        });
    },

    /**
     * Busca uma cidade pelo seu ID.
     * @param {number} id - ID da cidade.
     * @returns {Promise<City | null>} A cidade encontrada ou null.
     */
    findCityById(id: number): Promise<City | null> {
        return this.findOne({
            where: { id },
        });
    },
});
