import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ConductorService } from './conductor.service';
import { Conductor } from '../entities/conductor.entity';

@Controller('conductor')
export class ConductorController {
	constructor(private readonly conductorService: ConductorService) {}

	@Get()
	findAll(): Promise<Conductor[]> {
		return this.conductorService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string): Promise<Conductor | null> {
		return this.conductorService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<Conductor>): Promise<Conductor> {
		return this.conductorService.create(data);
	}

	@Put(':id')
	update(@Param('id') id: string, @Body() data: Partial<Conductor>): Promise<Conductor | null> {
		return this.conductorService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id') id: string): Promise<void> {
		return this.conductorService.remove(id);
	}
}
