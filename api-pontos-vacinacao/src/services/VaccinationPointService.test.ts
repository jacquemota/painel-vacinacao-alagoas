import { VaccinationPointService } from './VaccinationPointService';
import { VaccinationPointRepository } from '../repositories/__mocks__/VaccinationPointRepository';

describe('VaccinationPointService', () => {
    let pointService: VaccinationPointService;

    beforeEach(() => {
        // Injeta o repositório mockado no serviço
        pointService = new VaccinationPointService(VaccinationPointRepository as any);
        jest.clearAllMocks();
    });

    describe('findPointsByCityId', () => {
        it('deve retornar os pontos de vacinação para um cityId específico', async () => {
            const cityId = 1;
            
            const points = await pointService.findPointsByCityId(cityId);

            expect(points).toHaveLength(2);
            expect(points[0].name).toBe('Posto A');
            expect(points[1].name).toBe('Posto B');
            expect(VaccinationPointRepository.find).toHaveBeenCalledWith({
                where: { city: { id: cityId } },
                relations: ['city']
            });
        });

        it('deve retornar um array vazio se não houver pontos de vacinação para o cityId', async () => {
            const cityId = 99;

            const points = await pointService.findPointsByCityId(cityId);

            expect(points).toHaveLength(0);
            expect(VaccinationPointRepository.find).toHaveBeenCalledWith({
                where: { city: { id: cityId } },
                relations: ['city']
            });
        });
    });
});