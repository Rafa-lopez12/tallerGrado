import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
  ) {}

  async register(registerDto: RegisterDto) {
    const { correo_institucional, password, ...rest } = registerDto;
    const usuarioExistente = await this.usuarioRepository.findOne({ where: { correo_institucional } });
    if (usuarioExistente) throw new BadRequestException('El usuario ya existe');
    const hashedPassword = await bcrypt.hash(password, 10);
    const usuario = this.usuarioRepository.create({
      correo_institucional,
      password: hashedPassword,
      ...rest,
    });
    return this.usuarioRepository.save(usuario);
  }

  async login(loginDto: LoginDto) {
    const { correo_institucional, password } = loginDto;
    const usuario = await this.usuarioRepository.findOne({ where: { correo_institucional } });
    if (!usuario) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const esValido = await bcrypt.compare(password, usuario.password);
    if (!esValido) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    // Retornar datos básicos (puedes agregar JWT si tienes JwtService configurado)
    return {
      message: 'Login exitoso',
      usuario: {
        id: usuario.id_usuario,
        correo_institucional: usuario.correo_institucional,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        rol: usuario.rol,
      },
    };
  }
}
