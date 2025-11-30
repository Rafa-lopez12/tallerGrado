import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('estadoviaje')
export class EstadoViaje {
  @PrimaryGeneratedColumn()
  id_estado_viaje: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  nombre: string;
}
