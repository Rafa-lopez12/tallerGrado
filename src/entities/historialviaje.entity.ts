import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Viaje } from './viaje.entity';

@Entity('historialviaje')
export class HistorialViaje {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_historial: string;

  @Column({ type: 'int' })
  id_viaje: number;

  @ManyToOne(() => Viaje, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_viaje', referencedColumnName: 'id_viaje' })
  viaje: Viaje;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  ubicacion_lat_llegada?: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  ubicacion_lng_llegada?: number;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_hora: Date;

  @Column({ type: 'varchar', length: 50, nullable: true })
  tipo_evento?: string;
}
