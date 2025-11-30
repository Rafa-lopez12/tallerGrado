import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conductor } from '../entities/conductor.entity';

@Injectable()
export class ConductorService {
	constructor(
		@InjectRepository(Conductor)
		private readonly conductorRepository: Repository<Conductor>,
	) {}

	findAll(): Promise<Conductor[]> {
		return this.conductorRepository.find();
	}

	findOne(id_conductor: string): Promise<Conductor | null> {
		return this.conductorRepository.findOne({ where: { id_conductor } });
	}

	create(data: Partial<Conductor>): Promise<Conductor> {
		const conductor = this.conductorRepository.create(data);
		return this.conductorRepository.save(conductor);
	}

	async update(id_conductor: string, data: Partial<Conductor>): Promise<Conductor | null> {
		await this.conductorRepository.update(id_conductor, data);
		return this.findOne(id_conductor);
	}

	async remove(id_conductor: string): Promise<void> {
		await this.conductorRepository.delete(id_conductor);
	}
}
