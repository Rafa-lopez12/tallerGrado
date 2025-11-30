import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Conductor } from './conductor.entity';
import { Pasajero } from './pasajero.entity';
import { Viaje } from './viaje.entity';

@Entity('calificacionconductor')
export class CalificacionConductor {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_calificacion: string;

  @Column({ type: 'varchar', length: 36 })
  id_conductor: string;

  @ManyToOne(() => Conductor)
  @JoinColumn({ name: 'id_conductor', referencedColumnName: 'id_conductor' })
  conductor: Conductor;

  @Column({ type: 'varchar', length: 36 })
  id_pasajero: string;

  @ManyToOne(() => Pasajero)
  @JoinColumn({ name: 'id_pasajero', referencedColumnName: 'id_pasajero' })
  pasajero: Pasajero;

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

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
