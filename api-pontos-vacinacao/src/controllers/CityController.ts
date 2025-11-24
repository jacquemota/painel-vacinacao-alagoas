import { Controller, Get, Route, Path, Tags, SuccessResponse } from "tsoa";
import { CityService } from "../services/CityService";
import { CityDto } from "../dtos/CityDto";
import { NotFoundError } from "../utils/NotFoundError";

/**
 * Controller responsável pelas operações relacionadas às Cidades.
 * As rotas são prefixadas com /v1/cities.
 */
@Route("cities")
@Tags("Cidades")
export class CityController extends Controller {
    private cityService: CityService;

    constructor() {
        super();
        // Inicializa o serviço de cidades
        this.cityService = new CityService();
    }

    /**
     * Retorna a lista de todas as cidades do estado de Alagoas.
     * @returns {Promise<CityDto[]>} Lista de cidades.
     */
    @Get()
    @SuccessResponse(200, "OK")
    public async getAllCities(): Promise<CityDto[]> {
        // Chama o serviço para obter todas as cidades
        return this.cityService.findAllCities();
    }

    /**
     * Retorna os detalhes de uma cidade específica pelo seu ID.
     * @param {number} id - O ID da cidade.
     * @returns {Promise<CityDto>} Detalhes da cidade.
     * @throws {NotFoundError} Se a cidade não for encontrada.
     */
    @Get("{id}")
    @SuccessResponse(200, "OK")
    public async getCityById(
        @Path() id: number
    ): Promise<CityDto> {
        // Chama o serviço para buscar a cidade pelo ID
        const city = await this.cityService.findCityById(id);

        // Se a cidade não for encontrada, lança um erro 404
        if (!city) {
            throw new NotFoundError(`Cidade com ID ${id} não encontrada.`);
        }

        return city;
    }
}
