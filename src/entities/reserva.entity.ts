import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { PrimaryGeneratedColumn } from 'typeorm';
import { Viaje } from './viaje.entity';
import { Pasajero } from './pasajero.entity';
import { EstadoReserva } from './estadoreserva.entity';
import { MotivoCancelacion } from './motivocancelacion.entity';

@Entity('reserva')
export class Reserva {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_reserva' })
  id_reserva: number;

  @Column({ type: 'int' })
  id_viaje: number;

  @ManyToOne(() => Viaje, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_viaje', referencedColumnName: 'id_viaje' })
  viaje: Viaje;

  @Column({ type: 'int' })
  id_pasajero: number;

  @ManyToOne(() => Pasajero)
  @JoinColumn({ name: 'id_pasajero', referencedColumnName: 'id_pasajero' })
  pasajero: Pasajero;

  @Column({ type: 'int' })
  id_estado_reserva: number;

  @ManyToOne(() => EstadoReserva)
  @JoinColumn({ name: 'id_estado_reserva', referencedColumnName: 'id_estado_reserva' })
  estadoReserva: EstadoReserva;

  @Column({ type: 'int', nullable: true })
  id_motivo_cancelacion?: number;

  @ManyToOne(() => MotivoCancelacion, { nullable: true })
  @JoinColumn({ name: 'id_motivo_cancelacion', referencedColumnName: 'id_motivo_cancelacion' })
  motivoCancelacion?: MotivoCancelacion;

  @Column({ type: 'int' })
  asientos_reservados: number;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  punto_recogida_lat?: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  punto_recogida_lng?: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  direccion_recogida?: string;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_reserva: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_rechazo_conductor?: Date;

  @Column({ type: 'time', nullable: true })
  hora_recogida?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto_total: number;

  @Column({ type: 'text', nullable: true })
  instrucciones_especiales?: string;

  @Column({ type: 'boolean', default: false })
  requiere_equipaje: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
