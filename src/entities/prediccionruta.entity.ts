import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Viaje } from './viaje.entity';

@Entity('prediccionruta')
export class PrediccionRuta {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_prediccion: string;

  @Column({ type: 'int' })
  id_viaje: number;

  @ManyToOne(() => Viaje, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_viaje', referencedColumnName: 'id_viaje' })
  viaje: Viaje;

  @Column({ type: 'int', nullable: true })
  duracion_estimada_original?: number;

  @Column({ type: 'int', nullable: true })
  duracion_predicha_trafico?: number;

  @Column({ type: 'timestamp', nullable: true })
  hora_llegada_estimada?: Date;

  @Column({ type: 'int', nullable: true })
  nivel_confianza?: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  api_usada?: string;

  @CreateDateColumn({ type: 'timestamp' })
  timestamp_prediccion: Date;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  factor_congestion?: number;
}
