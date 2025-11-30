import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Conductor } from './conductor.entity';

@Entity('vehiculo')
export class Vehiculo {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_vehiculo: string;

  @Column({ type: 'varchar', length: 36 })
  id_conductor: string;

  @ManyToOne(() => Conductor, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_conductor', referencedColumnName: 'id_conductor' })
  conductor: Conductor;

  @Column({ type: 'varchar', length: 20, unique: true })
  placa: string;

  @Column({ type: 'varchar', length: 50 })
  marca: string;

  @Column({ type: 'varchar', length: 50 })
  modelo: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  color?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  url_foto?: string;

  @Column({ type: 'int' })
  capacidad_pasajeros: number;

  @Column({ type: 'int', nullable: true })
  anio?: number;

  @Column({ type: 'boolean', default: false })
  verificado: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
