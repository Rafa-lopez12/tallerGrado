import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';

@Injectable()
export class UsuarioService {
	constructor(
		@InjectRepository(Usuario)
		private readonly usuarioRepository: Repository<Usuario>,
	) {}

	findAll(): Promise<Usuario[]> {
		return this.usuarioRepository.find();
	}

	findOne(id_usuario: number): Promise<Usuario | null> {
		return this.usuarioRepository.findOne({ where: { id_usuario } });
	}

	create(data: Partial<Usuario>): Promise<Usuario> {
		const usuario = this.usuarioRepository.create(data);
		return this.usuarioRepository.save(usuario);
	}

	async update(id_usuario: number, data: Partial<Usuario>): Promise<Usuario | null> {
		await this.usuarioRepository.update(id_usuario, data);
		return this.findOne(id_usuario);
	}

	async remove(id_usuario: number): Promise<void> {
		await this.usuarioRepository.delete(id_usuario);
	}
}
