import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pasajero } from '../entities/pasajero.entity';

@Injectable()
export class PasajeroService {
	constructor(
		@InjectRepository(Pasajero)
		private readonly pasajeroRepository: Repository<Pasajero>,
	) {}

	findAll(): Promise<Pasajero[]> {
		return this.pasajeroRepository.find();
	}

	findOne(id_pasajero: string): Promise<Pasajero | null> {
		return this.pasajeroRepository.findOne({ where: { id_pasajero } });
	}

	create(data: Partial<Pasajero>): Promise<Pasajero> {
		const pasajero = this.pasajeroRepository.create(data);
		return this.pasajeroRepository.save(pasajero);
	}

	async update(id_pasajero: string, data: Partial<Pasajero>): Promise<Pasajero | null> {
		await this.pasajeroRepository.update(id_pasajero, data);
		return this.findOne(id_pasajero);
	}

	async remove(id_pasajero: string): Promise<void> {
		await this.pasajeroRepository.delete(id_pasajero);
	}
}
