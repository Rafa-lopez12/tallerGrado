import { Module } from '@nestjs/common';
import { CalificacionpasajeroService } from './calificacionpasajero.service';
import { CalificacionpasajeroController } from './calificacionpasajero.controller';

@Module({
  providers: [CalificacionpasajeroService],
  controllers: [CalificacionpasajeroController]
})
export class CalificacionpasajeroModule {}
