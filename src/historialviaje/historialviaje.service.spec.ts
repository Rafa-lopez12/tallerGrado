import { Test, TestingModule } from '@nestjs/testing';
import { HistorialviajeService } from './historialviaje.service';

describe('HistorialviajeService', () => {
  let service: HistorialviajeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HistorialviajeService],
    }).compile();

    service = module.get<HistorialviajeService>(HistorialviajeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
