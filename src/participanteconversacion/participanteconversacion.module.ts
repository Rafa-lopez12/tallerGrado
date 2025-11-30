import { Module } from '@nestjs/common';
import { ParticipanteconversacionService } from './participanteconversacion.service';
import { ParticipanteconversacionController } from './participanteconversacion.controller';

@Module({
  providers: [ParticipanteconversacionService],
  controllers: [ParticipanteconversacionController]
})
export class ParticipanteconversacionModule {}
