import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tiporeporte')
export class TipoReporte {
  @PrimaryGeneratedColumn()
  id_tipo_reporte: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  gravedad?: string;
}
