import { Module } from '@nestjs/common';
import { MensajeService } from './mensaje.service';
import { MensajeController } from './mensaje.controller';

@Module({
  providers: [MensajeService],
  controllers: [MensajeController]
})
export class MensajeModule {}
