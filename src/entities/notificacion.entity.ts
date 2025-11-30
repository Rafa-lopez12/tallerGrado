import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Usuario } from './usuario.entity';
import { TipoNotificacion } from './tiponotificacion.entity';

@Entity('notificacion')
export class Notificacion {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_notificacion: string;

  @Column({ type: 'int' })
  id_usuario: number;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario', referencedColumnName: 'id_usuario' })
  usuario: Usuario;

  @Column({ type: 'int' })
  id_tipo_notificacion: number;

  @ManyToOne(() => TipoNotificacion)
  @JoinColumn({ name: 'id_tipo_notificacion', referencedColumnName: 'id_tipo_notificacion' })
  tipoNotificacion: TipoNotificacion;

  @Column({ type: 'varchar', length: 100 })
  titulo: string;

  @Column({ type: 'text' })
  mensaje: string;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_envio: Date;

  @Column({ type: 'boolean', default: false })
  leida: boolean;
}
