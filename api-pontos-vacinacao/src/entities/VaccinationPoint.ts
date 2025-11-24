import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { City } from "./City";

@Entity("vaccination_points")
export class VaccinationPoint {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    address!: string;

    @Column({ type: "decimal", precision: 10, scale: 8, nullable: true })
    latitude!: number;

    @Column({ type: "decimal", precision: 11, scale: 8, nullable: true })
    longitude!: number;

    @Column({ nullable: true })
    phone!: string;

    @Column({ name: "opening_hours", nullable: true })
    openingHours!: string;

    @Column({ name: "vaccines_available", type: "text", nullable: true })
    vaccinesAvailable!: string;

    @ManyToOne(() => City, city => city.vaccinationPoints)
    @JoinColumn({ name: 'city_id' }) // Esta linha já cria a coluna city_id
    city!: City;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}