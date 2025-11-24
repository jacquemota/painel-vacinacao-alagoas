import { VaccinationPoint } from "../../entities/VaccinationPoint";
import { City } from "../../entities/City";

// Mock data para pontos de vacinação
const mockPoints: Partial<VaccinationPoint>[] = [
    { 
        id: 1, 
        name: "Posto A", 
        address: "Rua A", 
        phone: "1111", 
        openingHours: "8h-17h", 
        vaccinesAvailable: "COVID",
        city: { id: 1 } as City
    },
    { 
        id: 2, 
        name: "Posto B", 
        address: "Rua B", 
        phone: "2222", 
        openingHours: "8h-17h", 
        vaccinesAvailable: "Influenza",
        city: { id: 1 } as City
    },
    { 
        id: 3, 
        name: "Posto C", 
        address: "Rua C", 
        phone: "3333", 
        openingHours: "8h-17h", 
        vaccinesAvailable: "COVID",
        city: { id: 2 } as City
    },
];

export const VaccinationPointRepository = {
    find: jest.fn().mockImplementation((options: any) => {
        if (options?.where?.city?.id) {
            const cityId = options.where.city.id;
            return Promise.resolve(mockPoints.filter(point => point.city?.id === cityId) as VaccinationPoint[]);
        }
        return Promise.resolve(mockPoints as VaccinationPoint[]);
    }),

    findOne: jest.fn().mockImplementation((options: any) => {
        if (options?.where?.id) {
            const point = mockPoints.find(p => p.id === options.where.id);
            return Promise.resolve(point as VaccinationPoint | null);
        }
        return Promise.resolve(null);
    }),

    save: jest.fn().mockImplementation((point: VaccinationPoint) => {
        const newPoint = { ...point, id: Math.max(...mockPoints.map(p => p.id!)) + 1 };
        mockPoints.push(newPoint);
        return Promise.resolve(newPoint);
    }),

    remove: jest.fn().mockImplementation((point: VaccinationPoint) => {
        const index = mockPoints.findIndex(p => p.id === point.id);
        if (index !== -1) {
            mockPoints.splice(index, 1);
        }
        return Promise.resolve(point);
    }),
};