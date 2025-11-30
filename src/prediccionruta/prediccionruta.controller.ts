import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { PrediccionrutaService } from './prediccionruta.service';
import { PrediccionRuta } from '../entities/prediccionruta.entity';

@Controller('prediccionruta')
export class PrediccionrutaController {
	constructor(private readonly prediccionrutaService: PrediccionrutaService) {}

	@Get()
	findAll(): Promise<PrediccionRuta[]> {
		return this.prediccionrutaService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string): Promise<PrediccionRuta | null> {
		return this.prediccionrutaService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<PrediccionRuta>): Promise<PrediccionRuta> {
		return this.prediccionrutaService.create(data);
	}

	@Put(':id')
	update(@Param('id') id: string, @Body() data: Partial<PrediccionRuta>): Promise<PrediccionRuta | null> {
		return this.prediccionrutaService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id') id: string): Promise<void> {
		return this.prediccionrutaService.remove(id);
	}
}
