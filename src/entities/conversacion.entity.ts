import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Viaje } from './viaje.entity';

@Entity('conversacion')
export class Conversacion {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_conversacion: string;

  @Column({ type: 'int' })
  id_viaje: number;

  @ManyToOne(() => Viaje, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_viaje', referencedColumnName: 'id_viaje' })
  viaje: Viaje;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_creacion: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_ultimo_mensaje?: Date;

  @Column({ type: 'boolean', default: true })
  activa: boolean;
}
