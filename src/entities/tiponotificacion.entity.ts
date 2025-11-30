import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tiponotificacion')
export class TipoNotificacion {
  @PrimaryGeneratedColumn()
  id_tipo_notificacion: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  icono?: string;
}
