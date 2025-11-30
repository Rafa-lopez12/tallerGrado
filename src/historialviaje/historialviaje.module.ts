import { Module } from '@nestjs/common';
import { HistorialviajeService } from './historialviaje.service';
import { HistorialviajeController } from './historialviaje.controller';

@Module({
  providers: [HistorialviajeService],
  controllers: [HistorialviajeController]
})
export class HistorialviajeModule {}
