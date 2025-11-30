import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tipoviaje')
export class TipoViaje {
  @PrimaryGeneratedColumn()
  id_tipo_viaje: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  nombre: string;
}
