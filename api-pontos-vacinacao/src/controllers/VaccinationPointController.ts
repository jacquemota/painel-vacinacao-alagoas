import { Controller, Get, Route, Path, Tags, SuccessResponse } from "tsoa";
import { VaccinationPointService } from "../services/VaccinationPointService";
import { CityService } from "../services/CityService";
import { VaccinationPointDto } from "../dtos/VaccinationPointDto";
import { NotFoundError } from "../utils/NotFoundError";

/**
 * Controller responsável pelas operações relacionadas aos Pontos de Vacinação.
 * As rotas são prefixadas com /v1/vaccination-points.
 */
@Route("vaccination-points")
@Tags("Pontos de Vacinação")
export class VaccinationPointController extends Controller {
    private pointService: VaccinationPointService;
    private cityService: CityService;

    constructor() {
        super();
        // Inicializa os serviços necessários
        this.pointService = new VaccinationPointService();
        this.cityService = new CityService();
    }

    /**
     * Retorna todos os pontos de vacinação de uma cidade específica.
     * @param {number} cityId - O ID da cidade.
     * @returns {Promise<VaccinationPointDto[]>} Lista de pontos de vacinação.
     * @throws {NotFoundError} Se a cidade não for encontrada.
     */
    @Get("{cityId}")
    @SuccessResponse(200, "OK")
    public async getPointsByCityId(
        @Path() cityId: number
    ): Promise<VaccinationPointDto[]> {
        // 1. Verifica se a cidade existe
        const city = await this.cityService.findCityById(cityId);
        if (!city) {
            throw new NotFoundError(`Cidade com ID ${cityId} não encontrada. Não é possível buscar pontos de vacinação.`);
        }

        // 2. Busca os pontos de vacinação
        return this.pointService.findPointsByCityId(cityId);
    }
}
