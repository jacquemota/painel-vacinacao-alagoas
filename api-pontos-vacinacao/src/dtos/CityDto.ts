/**
 * DTO (Data Transfer Object) para representar uma Cidade na resposta da API.
 * Usado para tipagem e documentação Swagger.
 */
export interface CityDto {
    /**
     * Identificador único da cidade.
     * @example 1
     */
    id: number;

    /**
     * Nome da cidade.
     * @example "Maceió"
     */
    name: string;

    /**
     * Estado da federação. Fixo como 'AL'.
     * @example "AL"
     */
    state: string;
}
