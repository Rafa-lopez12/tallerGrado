
import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn } from 'typeorm';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_usuario' })
  id_usuario: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  correo_institucional: string;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 100 })
  apellido: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono?: string;

  @Column({ type: 'varchar', length: 20, unique: true, nullable: true })
  carnet_universitario?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  carrera?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto_perfil?: string;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0.0 })
  calificacion_promedio: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_registro: Date;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @Column({ type: 'varchar', length: 20, nullable: true })
  genero?: string;

  @Column({ type: 'date', nullable: true })
  fecha_nacimiento?: Date;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @Column({
    type: 'varchar',
    length: 20,
    default: 'pasajero',
  })
  rol: string; // 'pasajero' | 'conductor' | 'admin'
}
