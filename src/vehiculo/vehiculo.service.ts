import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehiculo } from '../entities/vehiculo.entity';

@Injectable()
export class VehiculoService {
	constructor(
		@InjectRepository(Vehiculo)
		private readonly vehiculoRepository: Repository<Vehiculo>,
	) {}

	findAll(): Promise<Vehiculo[]> {
		return this.vehiculoRepository.find();
	}

	findOne(id_vehiculo: string): Promise<Vehiculo | null> {
		return this.vehiculoRepository.findOne({ where: { id_vehiculo } });
	}

	create(data: Partial<Vehiculo>): Promise<Vehiculo> {
		const vehiculo = this.vehiculoRepository.create(data);
		return this.vehiculoRepository.save(vehiculo);
	}

	async update(id_vehiculo: string, data: Partial<Vehiculo>): Promise<Vehiculo | null> {
		await this.vehiculoRepository.update(id_vehiculo, data);
		return this.findOne(id_vehiculo);
	}

	async remove(id_vehiculo: string): Promise<void> {
		await this.vehiculoRepository.delete(id_vehiculo);
	}
}
