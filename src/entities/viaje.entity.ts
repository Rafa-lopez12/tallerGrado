import { Entity, PrimaryColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Conductor } from './conductor.entity';
import { Vehiculo } from './vehiculo.entity';
import { TipoViaje } from './tipoviaje.entity';
import { EstadoViaje } from './estadoviaje.entity';

@Entity('viaje')
export class Viaje {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id_viaje' })
  id_viaje: number;

  @Column({ type: 'varchar', length: 36 })
  id_conductor: string;

  @ManyToOne(() => Conductor)
  @JoinColumn({ name: 'id_conductor', referencedColumnName: 'id_conductor' })
  conductor: Conductor;

  @Column({ type: 'varchar', length: 36 })
  id_vehiculo: string;

  @ManyToOne(() => Vehiculo)
  @JoinColumn({ name: 'id_vehiculo', referencedColumnName: 'id_vehiculo' })
  vehiculo: Vehiculo;

  @Column({ type: 'int' })
  id_tipo_viaje: number;

  @ManyToOne(() => TipoViaje)
  @JoinColumn({ name: 'id_tipo_viaje', referencedColumnName: 'id_tipo_viaje' })
  tipoViaje: TipoViaje;

  @Column({ type: 'int' })
  id_estado_viaje: number;

  @ManyToOne(() => EstadoViaje)
  @JoinColumn({ name: 'id_estado_viaje', referencedColumnName: 'id_estado_viaje' })
  estadoViaje: EstadoViaje;

  @Column({ type: 'decimal', precision: 10, scale: 8 })
  origen_lat: number;

  @Column({ type: 'decimal', precision: 11, scale: 8 })
  origen_lng: number;

  @Column({ type: 'decimal', precision: 10, scale: 8 })
  destino_lat: number;

  @Column({ type: 'decimal', precision: 11, scale: 8 })
  destino_lng: number;

  @Column({ type: 'varchar', length: 255 })
  nombre_origen: string;

  @Column({ type: 'varchar', length: 255 })
  nombre_destino: string;

  @Column({ type: 'timestamp' })
  fecha_hora_salida: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_hora_llegada_estimada?: Date;

  @Column({ type: 'int' })
  asientos_disponibles: number;

  @Column({ type: 'int', default: 0 })
  asientos_ocupados: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio_por_asiento: number;

  @Column({ type: 'text', nullable: true })
  notas?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  precio_sugerido?: number;

  @Column({ type: 'boolean', default: true })
  permite_equipaje: boolean;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_creacion: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  distancia_km?: number;

  @Column({ type: 'int', nullable: true })
  duracion_estimada_min?: number;

  @Column({ type: 'boolean', default: false })
  permite_mascotas: boolean;

  @Column({ type: 'text', nullable: true })
  preferencias_pasajeros?: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
