import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { PasajeroService } from './pasajero.service';
import { Pasajero } from '../entities/pasajero.entity';

@Controller('pasajero')
export class PasajeroController {
	constructor(private readonly pasajeroService: PasajeroService) {}

	@Get()
	findAll(): Promise<Pasajero[]> {
		return this.pasajeroService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string): Promise<Pasajero | null> {
		return this.pasajeroService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<Pasajero>): Promise<Pasajero> {
		return this.pasajeroService.create(data);
	}

	@Put(':id')
	update(@Param('id') id: string, @Body() data: Partial<Pasajero>): Promise<Pasajero | null> {
		return this.pasajeroService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id') id: string): Promise<void> {
		return this.pasajeroService.remove(id);
	}
}
