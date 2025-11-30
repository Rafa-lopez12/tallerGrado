import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reserva } from '../entities/reserva.entity';

@Injectable()
export class ReservaService {
	constructor(
		@InjectRepository(Reserva)
		private readonly reservaRepository: Repository<Reserva>,
	) {}

	findAll(): Promise<Reserva[]> {
		return this.reservaRepository.find();
	}

	findOne(id_reserva: number): Promise<Reserva | null> {
		return this.reservaRepository.findOne({ where: { id_reserva } });
	}

	create(data: Partial<Reserva>): Promise<Reserva> {
		const reserva = this.reservaRepository.create(data);
		return this.reservaRepository.save(reserva);
	}

	async update(id_reserva: number, data: Partial<Reserva>): Promise<Reserva | null> {
		await this.reservaRepository.update(id_reserva, data);
		return this.findOne(id_reserva);
	}

	async remove(id_reserva: number): Promise<void> {
		await this.reservaRepository.delete(id_reserva);
	}
}
