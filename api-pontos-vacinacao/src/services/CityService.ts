import { CityRepository } from "../repositories/CityRepository";
import { CityDto } from "../dtos/CityDto";
import { City } from "../entities/City";

/**
 * Serviço responsável pela lógica de negócio relacionada às Cidades.
 */
export class CityService {
    /**
     * Converte uma entidade City para um DTO CityDto.
     * @param {City} city - Entidade City.
     * @returns {CityDto} DTO da cidade.
     */
    private toDto(city: City): CityDto {
        return {
            id: city.id,
            name: city.name,
            state: city.state,
        };
    }

    /**
     * Busca todas as cidades do estado de Alagoas.
     * @returns {Promise<CityDto[]>} Lista de DTOs de cidades.
     */
    async findAllCities(): Promise<CityDto[]> {
        const cities = await CityRepository.findAllCities();
        return cities.map(this.toDto);
    }

    /**
     * Busca uma cidade pelo seu ID.
     * @param {number} id - ID da cidade.
     * @returns {Promise<CityDto | null>} DTO da cidade ou null se não encontrada.
     */
    async findCityById(id: number): Promise<CityDto | null> {
        const city = await CityRepository.findCityById(id);
        if (!city) {
            return null;
        }
        return this.toDto(city);
    }
}
