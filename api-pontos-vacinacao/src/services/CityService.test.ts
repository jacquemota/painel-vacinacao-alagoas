import { CityService } from "./CityService";
import { CityRepository } from "../repositories/CityRepository";

// Mocka o módulo CityRepository para que o Service use o mock em vez do real
jest.mock("../repositories/CityRepository");

describe("CityService", () => {
    let cityService: CityService;

    // Inicializa o serviço antes de cada teste
    beforeEach(() => {
        cityService = new CityService();
        // Limpa os mocks antes de cada teste para garantir isolamento
        jest.clearAllMocks();
    });

    // Teste para a função findAllCities
    it("deve retornar todas as cidades", async () => {
        // Executa a função do serviço
        const cities = await cityService.findAllCities();

        // Verifica se o repositório foi chamado corretamente
        expect(CityRepository.findAllCities).toHaveBeenCalledTimes(1);

        // Verifica se o resultado é um array de DTOs
        expect(cities).toHaveLength(2);
        expect(cities[0]).toEqual({ id: 1, name: "Maceió", state: "AL" });
    });

    // Teste para a função findCityById com sucesso
    it("deve retornar uma cidade pelo ID", async () => {
        const cityId = 1;
        const city = await cityService.findCityById(cityId);

        // Verifica se o repositório foi chamado com o ID correto
        expect(CityRepository.findCityById).toHaveBeenCalledWith(cityId);

        // Verifica se o resultado é o DTO esperado
        expect(city).toEqual({ id: 1, name: "Maceió", state: "AL" });
    });

    // Teste para a função findCityById quando a cidade não é encontrada
    it("deve retornar null se a cidade não for encontrada", async () => {
        // Configura o mock para retornar null para um ID inexistente
        (CityRepository.findCityById as jest.Mock).mockResolvedValueOnce(null);

        const cityId = 99;
        const city = await cityService.findCityById(cityId);

        // Verifica se o repositório foi chamado
        expect(CityRepository.findCityById).toHaveBeenCalledWith(cityId);

        // Verifica se o resultado é null
        expect(city).toBeNull();
    });
});
