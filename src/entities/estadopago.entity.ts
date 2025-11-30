import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('estadopago')
export class EstadoPago {
  @PrimaryGeneratedColumn()
  id_estado_pago: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  estado: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;
}
