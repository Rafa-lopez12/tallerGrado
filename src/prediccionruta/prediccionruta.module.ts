import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PrediccionRuta } from '../entities/prediccionruta.entity';
import { PrediccionrutaService } from './prediccionruta.service';
import { PrediccionrutaController } from './prediccionruta.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PrediccionRuta])],
  providers: [PrediccionrutaService],
  controllers: [PrediccionrutaController],
})
export class PrediccionrutaModule {}
