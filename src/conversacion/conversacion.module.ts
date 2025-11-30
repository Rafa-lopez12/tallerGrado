import { Module } from '@nestjs/common';
import { ConversacionService } from './conversacion.service';
import { ConversacionController } from './conversacion.controller';

@Module({
  providers: [ConversacionService],
  controllers: [ConversacionController]
})
export class ConversacionModule {}
