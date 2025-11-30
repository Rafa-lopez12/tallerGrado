import { Module } from '@nestjs/common';
import { DocumentoconductorService } from './documentoconductor.service';
import { DocumentoconductorController } from './documentoconductor.controller';

@Module({
  providers: [DocumentoconductorService],
  controllers: [DocumentoconductorController]
})
export class DocumentoconductorModule {}
