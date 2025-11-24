import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

/**
 * Migration inicial para criar as tabelas 'cities' e 'vaccination_points'.
 * O timestamp no nome da classe é gerado automaticamente pelo TypeORM.
 */
export class InitialSchema1763220301719 implements MigrationInterface {

    /**
     * Método 'up' para aplicar a migration (criação das tabelas).
     */
    public async up(queryRunner: QueryRunner): Promise<void> {
        // 1. Criação da tabela 'cities'
        await queryRunner.createTable(
            new Table({
                name: "cities",
                columns: [
                    {
                        name: "id",
                        type: "int",
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: "increment",
                        comment: "Identificador único da cidade",
                    },
                    {
                        name: "name",
                        type: "varchar",
                        length: "100",
                        isNullable: false,
                        comment: "Nome da cidade",
                    },
                    {
                        name: "state",
                        type: "varchar",
                        length: "2",
                        default: "'AL'",
                        isNullable: false,
                        comment: "Estado da federação (Fixo como 'AL')",
                    },
                    {
                        name: "createdAt",
                        type: "timestamp",
                        default: "now()",
                        isNullable: false,
                        comment: "Data de criação do registro",
                    },
                    {
                        name: "updatedAt",
                        type: "timestamp",
                        default: "now()",
                        isNullable: false,
                        comment: "Data da última atualização do registro",
                    },
                ],
            }),
            true
        );

        // 2. Criação da tabela 'vaccination_points'
        await queryRunner.createTable(
            new Table({
                name: "vaccination_points",
                columns: [
                    {
                        name: "id",
                        type: "int",
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: "increment",
                        comment: "Identificador único do ponto de vacinação",
                    },
                    {
                        name: "city_id",
                        type: "int",
                        isNullable: false,
                        comment: "Chave estrangeira para a tabela 'cities'",
                    },
                    {
                        name: "name",
                        type: "varchar",
                        length: "255",
                        isNullable: false,
                        comment: "Nome do ponto de vacinação",
                    },
                    {
                        name: "address",
                        type: "varchar",
                        length: "255",
                        isNullable: false,
                        comment: "Endereço completo",
                    },
                    {
                        name: "latitude",
                        type: "decimal",
                        precision: 10,
                        scale: 8,
                        isNullable: true,
                        comment: "Latitude",
                    },
                    {
                        name: "longitude",
                        type: "decimal",
                        precision: 11,
                        scale: 8,
                        isNullable: true,
                        comment: "Longitude",
                    },
                    {
                        name: "phone",
                        type: "varchar",
                        length: "20",
                        isNullable: true,
                        comment: "Telefone de contato",
                    },
                    {
                        name: "opening_hours",
                        type: "varchar",
                        length: "100",
                        isNullable: true,
                        comment: "Horário de funcionamento",
                    },
                    {
                        name: "vaccines_available",
                        type: "text",
                        isNullable: true,
                        comment: "Vacinas disponíveis",
                    },
                    {
                        name: "createdAt",
                        type: "timestamp",
                        default: "now()",
                        isNullable: false,
                        comment: "Data de criação do registro",
                    },
                    {
                        name: "updatedAt",
                        type: "timestamp",
                        default: "now()",
                        isNullable: false,
                        comment: "Data da última atualização do registro",
                    },
                ],
            }),
            true
        );

        // 3. Criação da Chave Estrangeira (Foreign Key)
        await queryRunner.createForeignKey(
            "vaccination_points",
            new TableForeignKey({
                columnNames: ["city_id"],
                referencedColumnNames: ["id"],
                referencedTableName: "cities",
                onDelete: "CASCADE", // Se a cidade for deletada, os pontos de vacinação também são.
                name: "FK_vaccination_points_city_id",
            })
        );
    }

    /**
     * Método 'down' para reverter a migration (remoção das tabelas).
     */
    public async down(queryRunner: QueryRunner): Promise<void> {
        // 1. Remove a Chave Estrangeira
        const table = await queryRunner.getTable("vaccination_points");
        const foreignKey = table!.foreignKeys.find(fk => fk.name === "FK_vaccination_points_city_id");
        if (foreignKey) {
            await queryRunner.dropForeignKey("vaccination_points", foreignKey);
        }

        // 2. Remove as tabelas
        await queryRunner.dropTable("vaccination_points");
        await queryRunner.dropTable("cities");
    }
}
