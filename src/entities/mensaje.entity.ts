import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Conversacion } from './conversacion.entity';
import { Usuario } from './usuario.entity';

@Entity('mensaje')
export class Mensaje {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_mensaje: string;

  @Column({ type: 'varchar', length: 36 })
  id_conversacion: string;

  @ManyToOne(() => Conversacion, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_conversacion', referencedColumnName: 'id_conversacion' })
  conversacion: Conversacion;

  @Column({ type: 'int' })
  id_usuario_remitente: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario_remitente', referencedColumnName: 'id_usuario' })
  usuarioRemitente: Usuario;

  @Column({ type: 'text' })
  contenido: string;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_hora: Date;

  @Column({ type: 'varchar', length: 20, default: 'texto' })
  tipo_mensaje: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  url_adjunto?: string;

  @Column({ type: 'boolean', default: false })
  editado: boolean;

  @Column({ type: 'timestamp', nullable: true })
  fecha_edicion?: Date;
}
