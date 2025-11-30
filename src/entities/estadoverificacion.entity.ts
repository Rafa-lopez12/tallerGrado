import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('estadoverificacion')
export class EstadoVerificacion {
  @PrimaryGeneratedColumn()
  id_estado: number;

  @Column({ type: 'varchar', length: 50 })
  tipo_estado: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;
}
