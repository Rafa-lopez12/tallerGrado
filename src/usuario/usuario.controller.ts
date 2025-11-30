import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { Usuario } from '../entities/usuario.entity';

@Controller('usuario')
export class UsuarioController {
	constructor(private readonly usuarioService: UsuarioService) {}

	@Get()
	findAll(): Promise<Usuario[]> {
		return this.usuarioService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseIntPipe) id: number): Promise<Usuario | null> {
		return this.usuarioService.findOne(id);
	}

	@Post()
	create(@Body() data: Partial<Usuario>): Promise<Usuario> {
		return this.usuarioService.create(data);
	}

	@Put(':id')
	update(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<Usuario>): Promise<Usuario | null> {
		return this.usuarioService.update(id, data);
	}

	@Delete(':id')
	remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
		return this.usuarioService.remove(id);
	}
}
