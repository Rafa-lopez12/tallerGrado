import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { PrimaryGeneratedColumn } from 'typeorm';
import { Reserva } from './reserva.entity';
import { MetodoPago } from './metodopago.entity';
import { EstadoPago } from './estadopago.entity';

@Entity('pago')
export class Pago {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_pago' })
  id_pago: number;

  @Column({ type: 'int' })
  id_reserva: number;

  @ManyToOne(() => Reserva, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_reserva', referencedColumnName: 'id_reserva' })
  reserva: Reserva;

  @Column({ type: 'int' })
  id_metodo_pago: number;

  @ManyToOne(() => MetodoPago)
  @JoinColumn({ name: 'id_metodo_pago', referencedColumnName: 'id_metodo_pago' })
  metodoPago: MetodoPago;

  @Column({ type: 'int' })
  id_estado_pago: number;

  @ManyToOne(() => EstadoPago)
  @JoinColumn({ name: 'id_estado_pago', referencedColumnName: 'id_estado_pago' })
  estadoPago: EstadoPago;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto: number;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_pago: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.0 })
  comision_plataforma: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto_conductor: number;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  codigo_transaccion?: string;
}
