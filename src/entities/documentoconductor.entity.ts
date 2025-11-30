import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { PrimaryGeneratedColumn } from 'typeorm';
import { Conductor } from './conductor.entity';
import { EstadoVerificacion } from './estadoverificacion.entity';

@Entity('documentoconductor')
export class DocumentoConductor {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_documento_conductor' })
  id_documento_conductor: number;

  @Column({ type: 'varchar', length: 36, unique: true })
  id_conductor: string;

  @ManyToOne(() => Conductor, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_conductor', referencedColumnName: 'id_conductor' })
  conductor: Conductor;

  @Column({ type: 'int' })
  id_estado: number;

  @ManyToOne(() => EstadoVerificacion)
  @JoinColumn({ name: 'id_estado', referencedColumnName: 'id_estado' })
  estado: EstadoVerificacion;

  @Column({ type: 'varchar', length: 50, nullable: true })
  nro_licencia?: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  nro_ci?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  seguro_vehiculo?: string;

  @Column({ type: 'text', nullable: true })
  observacion?: string;

  @Column({ type: 'date', nullable: true })
  fecha_emision_licencia?: Date;

  @Column({ type: 'date', nullable: true })
  fecha_vencimiento_licencia?: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
  url_documento_licencia?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  url_documento_ci?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  url_seguro?: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
