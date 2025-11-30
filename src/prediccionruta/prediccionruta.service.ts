import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PrediccionRuta } from '../entities/prediccionruta.entity';

@Injectable()
export class PrediccionrutaService {
	constructor(
		@InjectRepository(PrediccionRuta)
		private readonly prediccionRutaRepository: Repository<PrediccionRuta>,
	) {}

	findAll(): Promise<PrediccionRuta[]> {
		return this.prediccionRutaRepository.find();
	}

	findOne(id_prediccion: string): Promise<PrediccionRuta | null> {
		return this.prediccionRutaRepository.findOne({ where: { id_prediccion } });
	}

	create(data: Partial<PrediccionRuta>): Promise<PrediccionRuta> {
		const prediccion = this.prediccionRutaRepository.create(data);
		return this.prediccionRutaRepository.save(prediccion);
	}

	async update(id_prediccion: string, data: Partial<PrediccionRuta>): Promise<PrediccionRuta | null> {
		await this.prediccionRutaRepository.update(id_prediccion, data);
		return this.findOne(id_prediccion);
	}

	async remove(id_prediccion: string): Promise<void> {
		await this.prediccionRutaRepository.delete(id_prediccion);
	}
}
