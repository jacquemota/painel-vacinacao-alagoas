import { City } from "../entities/City";
import { VaccinationPoint } from "../entities/VaccinationPoint";

// Dados de 10 cidades de Alagoas
export const cityData: Partial<City>[] = [
    { name: "Maceió" },
    { name: "Arapiraca" },
    { name: "Palmeira dos Índios" },
    { name: "Rio Largo" },
    { name: "Penedo" },
    { name: "União dos Palmares" },
    { name: "São Miguel dos Campos" },
    { name: "Coruripe" },
    { name: "Delmiro Gouveia" },
    { name: "Marechal Deodoro" },
];

// Dados de 30 pontos de vacinação (3 por cidade)
// Os cityId serão preenchidos dinamicamente no script de seed
export const pointData: Partial<VaccinationPoint>[] = [
    // Maceió (ID 1)
    { name: "Posto de Saúde Central de Maceió", address: "Rua do Comércio, 500", phone: "(82) 3333-1001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "COVID-19, Influenza" },
    { name: "Drive-Thru Pátio Maceió", address: "Av. Principal, s/n, Pátio", latitude: -9.5890, longitude: -35.7890, phone: "(82) 3333-1002", openingHours: "Seg-Sáb, 9h-16h", vaccinesAvailable: "COVID-19" },
    { name: "Unidade Básica de Saúde Ponta Verde", address: "Rua da Praia, 10", latitude: -9.6750, longitude: -35.7150, phone: "(82) 3333-1003", openingHours: "Seg-Sex, 8h-16h", vaccinesAvailable: "Rotavírus, HPV" },

    // Arapiraca (ID 2)
    { name: "Centro de Saúde 24h Arapiraca", address: "Rua do Centro, 123", latitude: -9.7500, longitude: -36.6600, phone: "(82) 3522-2001", openingHours: "24h", vaccinesAvailable: "Todas as vacinas do calendário" },
    { name: "UBS Canafístula", address: "Rua da Canafístula, 45", latitude: -9.7600, longitude: -36.6700, phone: "(82) 3522-2002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Influenza" },
    { name: "Ginásio Municipal de Esportes", address: "Av. Esportiva, 10", latitude: -9.7400, longitude: -36.6500, phone: "(82) 3522-2003", openingHours: "Sáb, 8h-12h", vaccinesAvailable: "COVID-19" },

    // Palmeira dos Índios (ID 3)
    { name: "Posto de Saúde Dr. Fulano", address: "Praça da Matriz, s/n", latitude: -9.4000, longitude: -36.6300, phone: "(82) 3421-3001", openingHours: "Seg-Sex, 7h-13h", vaccinesAvailable: "Todas" },
    { name: "UBS Xucurus", address: "Rua Indígena, 5", latitude: -9.4100, longitude: -36.6400, phone: "(82) 3421-3002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Hepatite B" },
    { name: "Secretaria de Saúde", address: "Av. Governador, 100", latitude: -9.3900, longitude: -36.6200, phone: "(82) 3421-3003", openingHours: "Seg-Sex, 8h-14h", vaccinesAvailable: "COVID-19" },

    // Rio Largo (ID 4)
    { name: "Unidade de Saúde Tabuleiro", address: "Rua do Tabuleiro, 1", latitude: -9.5000, longitude: -35.8500, phone: "(82) 3261-4001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Influenza, COVID-19" },
    { name: "Posto de Saúde Centro", address: "Rua Central, 50", latitude: -9.5100, longitude: -35.8600, phone: "(82) 3261-4002", openingHours: "Seg-Sex, 8h-12h", vaccinesAvailable: "Poliomielite" },
    { name: "Escola Municipal", address: "Rua da Escola, 20", latitude: -9.4900, longitude: -35.8400, phone: "(82) 3261-4003", openingHours: "Terças e Quintas, 14h-17h", vaccinesAvailable: "COVID-19" },

    // Penedo (ID 5)
    { name: "Posto de Saúde Histórico", address: "Praça Barão de Penedo, s/n", latitude: -10.2900, longitude: -36.5800, phone: "(82) 3551-5001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Todas" },
    { name: "UBS Oiteiro", address: "Rua do Oiteiro, 15", latitude: -10.3000, longitude: -36.5900, phone: "(82) 3551-5002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Febre Amarela" },
    { name: "Hospital Regional", address: "Av. Principal, 300", latitude: -10.2800, longitude: -36.5700, phone: "(82) 3551-5003", openingHours: "24h", vaccinesAvailable: "COVID-19" },

    // União dos Palmares (ID 6)
    { name: "Centro de Saúde Zumbi", address: "Rua da Liberdade, 1", latitude: -9.1500, longitude: -36.0300, phone: "(82) 3281-6001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Todas" },
    { name: "UBS Quilombo", address: "Estrada do Quilombo, 10", latitude: -9.1600, longitude: -36.0400, phone: "(82) 3281-6002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Influenza" },
    { name: "Posto de Saúde Central", address: "Rua do Comércio, 20", latitude: -9.1400, longitude: -36.0200, phone: "(82) 3281-6003", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "COVID-19" },

    // São Miguel dos Campos (ID 7)
    { name: "Posto de Saúde Centro", address: "Rua do Centro, 50", latitude: -9.7800, longitude: -36.0900, phone: "(82) 3271-7001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Todas" },
    { name: "UBS Povoado Coité", address: "Estrada Coité, s/n", latitude: -9.7900, longitude: -36.1000, phone: "(82) 3271-7002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Hepatite A" },
    { name: "Ginásio Poliesportivo", address: "Av. Esportes, 5", latitude: -9.7700, longitude: -36.0800, phone: "(82) 3271-7003", openingHours: "Sáb, 8h-12h", vaccinesAvailable: "COVID-19" },

    // Coruripe (ID 8)
    { name: "Posto de Saúde Central", address: "Rua da Praia, 100", latitude: -10.1200, longitude: -36.1700, phone: "(82) 3273-8001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Todas" },
    { name: "UBS Poxim", address: "Rua do Poxim, 20", latitude: -10.1300, longitude: -36.1800, phone: "(82) 3273-8002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Influenza" },
    { name: "Hospital Municipal", address: "Av. Principal, 50", latitude: -10.1100, longitude: -36.1600, phone: "(82) 3273-8003", openingHours: "24h", vaccinesAvailable: "COVID-19" },

    // Delmiro Gouveia (ID 9)
    { name: "Posto de Saúde Delmiro", address: "Rua do Sertão, 1", latitude: -9.3800, longitude: -37.9900, phone: "(82) 3641-9001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Todas" },
    { name: "UBS Pedra", address: "Rua da Pedra, 15", latitude: -9.3900, longitude: -38.0000, phone: "(82) 3641-9002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Tétano" },
    { name: "Centro de Especialidades", address: "Av. Principal, 200", latitude: -9.3700, longitude: -37.9800, phone: "(82) 3641-9003", openingHours: "Seg-Sex, 8h-14h", vaccinesAvailable: "COVID-19" },

    // Marechal Deodoro (ID 10)
    { name: "Posto de Saúde Praia do Francês", address: "Rua da Praia, 1", latitude: -9.7600, longitude: -35.8800, phone: "(82) 3263-0001", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Todas" },
    { name: "UBS Taperaguá", address: "Rua da Lagoa, 5", latitude: -9.7700, longitude: -35.8900, phone: "(82) 3263-0002", openingHours: "Seg-Sex, 8h-17h", vaccinesAvailable: "Influenza" },
    { name: "Secretaria de Saúde", address: "Rua do Centro, 10", latitude: -9.7500, longitude: -35.8700, phone: "(82) 3263-0003", openingHours: "Seg-Sex, 8h-14h", vaccinesAvailable: "COVID-19" },
];
