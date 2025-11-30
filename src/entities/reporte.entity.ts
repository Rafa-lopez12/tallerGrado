import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Usuario } from './usuario.entity';
import { Viaje } from './viaje.entity';
import { TipoReporte } from './tiporeporte.entity';

@Entity('reporte')
export class Reporte {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_reporte' })
  id_reporte: number;

  @Column({ type: 'int' })
  id_usuario_reporta: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario_reporta', referencedColumnName: 'id_usuario' })
  usuarioReporta: Usuario;

  @Column({ type: 'int' })
  id_usuario_reportado: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario_reportado', referencedColumnName: 'id_usuario' })
  usuarioReportado: Usuario;

  @Column({ type: 'int', nullable: true })
  id_viaje?: number;

  @ManyToOne(() => Viaje, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'id_viaje', referencedColumnName: 'id_viaje' })
  viaje?: Viaje;

  @Column({ type: 'int' })
  id_tipo_reporte: number;

  @ManyToOne(() => TipoReporte)
  @JoinColumn({ name: 'id_tipo_reporte', referencedColumnName: 'id_tipo_reporte' })
  tipoReporte: TipoReporte;

  @Column({ type: 'text' })
  descripcion: string;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_reporte: Date;

  @Column({ type: 'boolean', default: false })
  resuelto: boolean;

  @Column({ type: 'timestamp', nullable: true })
  fecha_resolucion?: Date;

  @Column({ type: 'text', nullable: true })
  accion_tomada?: string;
}
