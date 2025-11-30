import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from './usuario.entity';

@Entity('pasajero')
export class Pasajero {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_pasajero: string;

  @Column({ type: 'int' })
  id_usuario: number;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario', referencedColumnName: 'id_usuario' })
  usuario: Usuario;

  @Column({ type: 'int', default: 0 })
  viajes_como_pasajero: number;

  @Column({ type: 'int', default: 0 })
  reservas_canceladas: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0.0 })
  calificacion_como_pasajero: number;

  @Column({ type: 'text', nullable: true })
  preferencias_viaje?: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
