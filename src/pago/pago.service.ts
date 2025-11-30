import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from '../entities/pago.entity';

@Injectable()
export class PagoService {
	constructor(
		@InjectRepository(Pago)
		private readonly pagoRepository: Repository<Pago>,
	) {}

	findAll(): Promise<Pago[]> {
		return this.pagoRepository.find();
	}

	findOne(id_pago: number): Promise<Pago | null> {
		return this.pagoRepository.findOne({ where: { id_pago } });
	}

	create(data: Partial<Pago>): Promise<Pago> {
		const pago = this.pagoRepository.create(data);
		return this.pagoRepository.save(pago);
	}

	async update(id_pago: number, data: Partial<Pago>): Promise<Pago | null> {
		await this.pagoRepository.update(id_pago, data);
		return this.findOne(id_pago);
	}

	async remove(id_pago: number): Promise<void> {
		await this.pagoRepository.delete(id_pago);
	}
}
