import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Conversacion } from './conversacion.entity';
import { Usuario } from './usuario.entity';

@Entity('participanteconversacion')
export class ParticipanteConversacion {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id_participante: string;

  @Column({ type: 'varchar', length: 36 })
  id_conversacion: string;

  @ManyToOne(() => Conversacion, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_conversacion', referencedColumnName: 'id_conversacion' })
  conversacion: Conversacion;

  @Column({ type: 'int' })
  id_usuario: number;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario', referencedColumnName: 'id_usuario' })
  usuario: Usuario;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_union: Date;

  @Column({ type: 'int', default: 0 })
  mensajes_no_leidos: number;

  @Column({ type: 'boolean', default: false })
  silenciado: boolean;

  @Column({ type: 'varchar', length: 36, nullable: true })
  ultimo_mensaje_visto?: string;

  @Column({ type: 'boolean', default: false })
  es_conductor: boolean;
}
