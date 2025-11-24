import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { VaccinationPoint } from "./VaccinationPoint";

@Entity("cities") // ← NOME DA TABELA EXPLÍCITO
export class City {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    state!: string;

    @OneToMany(() => VaccinationPoint, vaccinationPoint => vaccinationPoint.city)
    vaccinationPoints!: VaccinationPoint[];

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}