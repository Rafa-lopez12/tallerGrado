import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Viaje } from '../entities/viaje.entity';

@Injectable()
export class ViajeService {
	constructor(
		@InjectRepository(Viaje)
		private readonly viajeRepository: Repository<Viaje>,
	) {}

	findAll(): Promise<Viaje[]> {
		return this.viajeRepository.find();
	}

	findOne(id_viaje: number): Promise<Viaje | null> {
		return this.viajeRepository.findOne({ where: { id_viaje } });
	}

	create(data: Partial<Viaje>): Promise<Viaje> {
		const viaje = this.viajeRepository.create(data);
		return this.viajeRepository.save(viaje);
	}

	async update(id_viaje: number, data: Partial<Viaje>): Promise<Viaje | null> {
		await this.viajeRepository.update(id_viaje, data);
		return this.findOne(id_viaje);
	}

	async remove(id_viaje: number): Promise<void> {
		await this.viajeRepository.delete(id_viaje);
	}
}
