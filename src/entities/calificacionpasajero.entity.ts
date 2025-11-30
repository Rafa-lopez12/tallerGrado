import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { PrimaryGeneratedColumn } from 'typeorm';
import { Pasajero } from './pasajero.entity';
import { Conductor } from './conductor.entity';
import { Viaje } from './viaje.entity';

@Entity('calificacionpasajero')
export class CalificacionPasajero {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_calificacion' })
  id_calificacion: number;

  @Column({ type: 'varchar', length: 36 })
  id_pasajero: string;

  @ManyToOne(() => Pasajero)
  @JoinColumn({ name: 'id_pasajero', referencedColumnName: 'id_pasajero' })
  pasajero: Pasajero;

  @Column({ type: 'varchar', length: 36 })
  id_conductor: string;

  @ManyToOne(() => Conductor)
  @JoinColumn({ name: 'id_conductor', referencedColumnName: 'id_conductor' })
  conductor: Conductor;

  @Column({ type: 'int' })
  id_viaje: number;

  @ManyToOne(() => Viaje, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_viaje', referencedColumnName: 'id_viaje' })
  viaje: Viaje;

  @Column({ type: 'int' })
  puntuacion: number;

  @Column({ type: 'text', nullable: true })
  comentario?: string;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_calificacion: Date;

  @Column({ type: 'boolean', default: true })
  es_visible: boolean;

  @Column({ type: 'int', nullable: true })
  puntualidad?: number;

  @Column({ type: 'int', nullable: true })
  comportamiento?: number;

  @Column({ type: 'int', nullable: true })
  respeto?: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
