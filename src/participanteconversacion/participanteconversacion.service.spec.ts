import { Test, TestingModule } from '@nestjs/testing';
import { ParticipanteconversacionService } from './participanteconversacion.service';

describe('ParticipanteconversacionService', () => {
  let service: ParticipanteconversacionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ParticipanteconversacionService],
    }).compile();

    service = module.get<ParticipanteconversacionService>(ParticipanteconversacionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
