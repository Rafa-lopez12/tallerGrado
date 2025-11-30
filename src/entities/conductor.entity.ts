import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from './usuario.entity';

@Entity('conductor')
export class Conductor {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_conductor: string;

  @Column({ type: 'int' })
  id_usuario: number;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario', referencedColumnName: 'id_usuario' })
  usuario: Usuario;

  @Column({ type: 'int', default: 0 })
  viajes_completados: number;

  @Column({ type: 'boolean', default: false })
  verificado: boolean;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0.0 })
  calificacion_como_conductor: number;

  @Column({ type: 'int', default: 0 })
  viajes_cancelados: number;

  @Column({ type: 'date', nullable: true })
  fecha_verificacion?: Date;

  @Column({ type: 'varchar', length: 50, nullable: true })
  licencia_conducir?: string;

  @Column({ type: 'date', nullable: true })
  vencimiento_licencia?: Date;

  @Column({ type: 'varchar', length: 5, nullable: true })
  tipo_sangre?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  contacto_emergencia?: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
