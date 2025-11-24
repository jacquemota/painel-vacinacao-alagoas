import { City } from "../../entities/City";

// Dados mockados para simular o retorno do banco de dados
const mockCities: City[] = [
    { id: 1, name: "Maceió", state: "AL", createdAt: new Date(), updatedAt: new Date(), vaccinationPoints: [] },
    { id: 2, name: "Arapiraca", state: "AL", createdAt: new Date(), updatedAt: new Date(), vaccinationPoints: [] },
];

/**
 * Mock do CityRepository para uso em testes unitários.
 * Simula as funções de acesso a dados sem tocar no banco de dados real.
 */
export const CityRepository = {
    // Jest.fn() cria uma função mock que pode ser espionada e ter seu comportamento definido
    findAllCities: jest.fn().mockResolvedValue(mockCities),
    findCityById: jest.fn((id: number) => {
        return Promise.resolve(mockCities.find(city => city.id === id) || null);
    }),
};
