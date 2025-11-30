import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('motivocancelacion')
export class MotivoCancelacion {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_motivo_cancelacion' })
  id_motivo_cancelacion: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'boolean', default: false })
  aplica_penalizacion: boolean;

  @Column({ type: 'varchar', length: 20, nullable: true })
  tipo_usuario?: string;
}
