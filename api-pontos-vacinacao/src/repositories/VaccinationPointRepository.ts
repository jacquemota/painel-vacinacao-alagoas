import { AppDataSource } from "../database/data-source";
import { VaccinationPoint } from "../entities/VaccinationPoint";

/**
 * Repositório para operações de acesso a dados da entidade VaccinationPoint.
 * Utiliza o padrão Repository do TypeORM para abstrair a interação com o banco de dados.
 */
export const VaccinationPointRepository = AppDataSource.getRepository(VaccinationPoint).extend({
    /**
     * Busca todos os pontos de vacinação de uma cidade específica.
     * @param {number} cityId - ID da cidade.
     * @returns {Promise<VaccinationPoint[]>} Lista de pontos de vacinação.
     */
    findByCityId(cityId: number): Promise<VaccinationPoint[]> {
        return this.find({
            where: { cityId },
            order: {
                name: "ASC",
            },
        });
    },
});
