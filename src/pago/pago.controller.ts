import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ParseIntPipe } from '@nestjs/common';
import { PagoService } from './pago.service';
import { Pago } from '../entities/pago.entity';

@Controller('pago')
export class PagoController {
	constructor(private readonly pagoService: PagoService) {}

	@Get()
	findAll(): Promise<Pago[]> {
		return this.pagoService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number): Promise<Pago | null> {
		return this.pagoService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<Pago>): Promise<Pago> {
		return this.pagoService.create(data);
	}

	@Put(':id')
	update(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<Pago>): Promise<Pago | null> {
		return this.pagoService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
		return this.pagoService.remove(id);
	}
}
