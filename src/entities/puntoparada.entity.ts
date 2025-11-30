import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Viaje } from './viaje.entity';
import { Reserva } from './reserva.entity';

@Entity('puntoparada')
export class PuntoParada {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_punto: string;

  @Column({ type: 'int' })
  id_viaje: number;

  @ManyToOne(() => Viaje, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_viaje', referencedColumnName: 'id_viaje' })
  viaje: Viaje;

  @Column({ type: 'int', nullable: true })
  id_reserva?: number;

  @ManyToOne(() => Reserva, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'id_reserva', referencedColumnName: 'id_reserva' })
  reserva?: Reserva;

  @Column({ type: 'decimal', precision: 10, scale: 8 })
  ubicacion_lat: number;

  @Column({ type: 'decimal', precision: 11, scale: 8 })
  ubicacion_lng: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  referencia?: string;

  @Column({ type: 'timestamp', nullable: true })
  hora_estimada?: Date;

  @Column({ type: 'int' })
  orden: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
