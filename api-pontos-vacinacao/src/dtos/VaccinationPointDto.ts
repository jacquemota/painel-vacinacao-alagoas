/**
 * DTO (Data Transfer Object) para representar um Ponto de Vacinação na resposta da API.
 * Usado para tipagem e documentação Swagger.
 */
export interface VaccinationPointDto {
    /**
     * Identificador único do ponto de vacinação.
     * @example 5
     */
    id: number;

    /**
     * ID da cidade à qual o ponto de vacinação pertence.
     * @example 1
     */
    cityId: number;

    /**
     * Nome do ponto de vacinação.
     * @example "Posto de Saúde Central"
     */
    name: string;

    /**
     * Endereço completo do ponto de vacinação.
     * @example "Rua das Flores, 123, Centro"
     */
    address: string;

    /**
     * Latitude do ponto de vacinação.
     * @example -9.6659
     */
    latitude: number | null;

    /**
     * Longitude do ponto de vacinação.
     * @example -35.7351
     */
    longitude: number | null;

    /**
     * Telefone de contato.
     * @example "(82) 3333-4444"
     */
    phone: string | null;

    /**
     * Horário de funcionamento.
     * @example "Segunda a Sexta, 8h às 17h"
     */
    openingHours: string | null;

    /**
     * Vacinas disponíveis.
     * @example "COVID-19 (Pfizer, Coronavac), Influenza"
     */
    vaccinesAvailable: string | null;
}
