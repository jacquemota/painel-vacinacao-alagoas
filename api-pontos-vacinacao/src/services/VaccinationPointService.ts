import { Repository } from "typeorm";
import { VaccinationPoint } from "../entities/VaccinationPoint";
import { VaccinationPointDto } from "../dtos/VaccinationPointDto";
import { AppDataSource } from "../database/data-source";

export class VaccinationPointService {
    private vaccinationPointRepository: Repository<VaccinationPoint>;

    constructor(vaccinationPointRepository?: Repository<VaccinationPoint>) {
        // Permite injetar um repositório mock para testes
        this.vaccinationPointRepository = vaccinationPointRepository || AppDataSource.getRepository(VaccinationPoint);
    }

    /**
     * Encontra todos os pontos de vacinação de uma cidade específica
     * @param cityId ID da cidade
     * @returns Lista de pontos de vacinação
     */
    async findPointsByCityId(cityId: number): Promise<VaccinationPointDto[]> {
        const points = await this.vaccinationPointRepository.find({
            where: { city: { id: cityId } },
            relations: ["city"]
        });

        return points.map(point => this.toDto(point));
    }

    /**
     * Converte a entidade VaccinationPoint para DTO
     * @param point Entidade VaccinationPoint
     * @returns VaccinationPointDto
     */
    private toDto(point: VaccinationPoint): VaccinationPointDto {
        return {
            id: point.id,
            cityId: point.city.id, // Acessa o ID através da relação city
            name: point.name,
            address: point.address,
            latitude: point.latitude,
            longitude: point.longitude,
            phone: point.phone,
            openingHours: point.openingHours,
            vaccinesAvailable: point.vaccinesAvailable
        };
    }
}