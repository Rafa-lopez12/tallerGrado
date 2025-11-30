import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
  @IsNotEmpty({ message: 'Correo institucional es requerido' })
  @IsEmail({}, { message: 'Correo debe ser válido' })
  correo_institucional: string;

  @IsNotEmpty({ message: 'Contraseña es requerida' })
  @MinLength(6, { message: 'Contraseña debe tener mínimo 6 caracteres' })
  password: string;
}
