import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Viaje } from '../entities/viaje.entity';
import { ViajeService } from './viaje.service';
import { ViajeController } from './viaje.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Viaje])],
  providers: [ViajeService],
  controllers: [ViajeController],
})
export class ViajeModule {}
