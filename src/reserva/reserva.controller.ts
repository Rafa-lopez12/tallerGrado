import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ReservaService } from './reserva.service';
import { Reserva } from '../entities/reserva.entity';

@Controller('reserva')
export class ReservaController {
	constructor(private readonly reservaService: ReservaService) {}

	@Get()
	findAll(): Promise<Reserva[]> {
		return this.reservaService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number): Promise<Reserva | null> {
		return this.reservaService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<Reserva>): Promise<Reserva> {
		return this.reservaService.create(data);
	}

	@Put(':id')
	update(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<Reserva>): Promise<Reserva | null> {
		return this.reservaService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
		return this.reservaService.remove(id);
	}
}
