import { AppDataSource } from "../database/data-source";
import { City } from "../entities/City";
import { VaccinationPoint } from "../entities/VaccinationPoint";
import { cityData, pointData } from "./seed-data";

async function runSeed() {
    console.log("Iniciando o processo de Seed...");
    
    try {
        // Conectar ao banco de dados
        await AppDataSource.initialize();
        console.log("Conectado ao banco de dados");

        const queryRunner = AppDataSource.createQueryRunner();
        await queryRunner.connect();

        // Limpar tabelas usando SQL direto (com os nomes CORRETOS)
        console.log("Limpando tabelas...");
        await queryRunner.query('DELETE FROM vaccination_points'); // NOME CORRETO: plural
        await queryRunner.query('DELETE FROM cities');

        // Inserir cidades
        console.log("Inserindo cidades...");
        const cityEntities = cityData.map((cityData: any) => {
            const city = new City();
            Object.assign(city, cityData);
            return city;
        });
        const savedCities = await AppDataSource.manager.save(cityEntities);
        console.log(`${savedCities.length} cidades inseridas`);

        // Inserir pontos de vacinação
        console.log("Inserindo pontos de vacinação...");
        
        const vaccinationPointEntities = [];
        
        for (let i = 0; i < pointData.length; i++) {
            const pointDataItem = pointData[i];
            const point = new VaccinationPoint();
            Object.assign(point, pointDataItem);
            
            // Calcular qual cidade baseado na posição (3 pontos por cidade)
            const cityIndex = Math.floor(i / 3);
            const city = savedCities[cityIndex];
            
            if (city) {
                point.city = city;
                vaccinationPointEntities.push(point);
            }
        }

        const savedPoints = await AppDataSource.manager.save(vaccinationPointEntities);
        console.log(`${savedPoints.length} pontos de vacinação inseridos`);

        console.log("Seed completed successfully! 🎉");
        
    } catch (error) {
        console.error("Erro durante a execução do Seed:", error);
    } finally {
        // Fechar conexão
        await AppDataSource.destroy();
    }
}

runSeed();