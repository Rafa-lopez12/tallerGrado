import { Module } from '@nestjs/common';
import { CalificacionconductorService } from './calificacionconductor.service';
import { CalificacionconductorController } from './calificacionconductor.controller';

@Module({
  providers: [CalificacionconductorService],
  controllers: [CalificacionconductorController]
})
export class CalificacionconductorModule {}
