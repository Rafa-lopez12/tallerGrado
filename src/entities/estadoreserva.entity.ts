import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('estadoreserva')
export class EstadoReserva {
  @PrimaryGeneratedColumn()
  id_estado_reserva: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;
}
