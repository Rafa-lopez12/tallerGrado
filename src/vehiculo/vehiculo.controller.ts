import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { VehiculoService } from './vehiculo.service';
import { Vehiculo } from '../entities/vehiculo.entity';

@Controller('vehiculo')
export class VehiculoController {
	constructor(private readonly vehiculoService: VehiculoService) {}

	@Get()
	findAll(): Promise<Vehiculo[]> {
		return this.vehiculoService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string): Promise<Vehiculo | null> {
		return this.vehiculoService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<Vehiculo>): Promise<Vehiculo> {
		return this.vehiculoService.create(data);
	}

	@Put(':id')
	update(@Param('id') id: string, @Body() data: Partial<Vehiculo>): Promise<Vehiculo | null> {
		return this.vehiculoService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id') id: string): Promise<void> {
		return this.vehiculoService.remove(id);
	}
}
