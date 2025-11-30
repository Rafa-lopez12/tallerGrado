import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ParseIntPipe } from '@nestjs/common';
import { ViajeService } from './viaje.service';
import { Viaje } from '../entities/viaje.entity';

@Controller('viaje')
export class ViajeController {
	constructor(private readonly viajeService: ViajeService) {}

	@Get()
	findAll(): Promise<Viaje[]> {
		return this.viajeService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number): Promise<Viaje | null> {
		return this.viajeService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<Viaje>): Promise<Viaje> {
		return this.viajeService.create(data);
	}

	@Put(':id')
	update(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<Viaje>): Promise<Viaje | null> {
		return this.viajeService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
		return this.viajeService.remove(id);
	}
}
