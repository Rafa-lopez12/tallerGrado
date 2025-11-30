import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('metodopago')
export class MetodoPago {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_metodo_pago' })
  id_metodo_pago: number;

  @Column({ type: 'varchar', length: 50 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}
