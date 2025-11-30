import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pasajero } from '../entities/pasajero.entity';
import { PasajeroService } from './pasajero.service';
import { PasajeroController } from './pasajero.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Pasajero])],
  providers: [PasajeroService],
  controllers: [PasajeroController],
})
export class PasajeroModule {}
