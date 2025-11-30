import { Test, TestingModule } from '@nestjs/testing';
import { CalificacionpasajeroService } from './calificacionpasajero.service';

describe('CalificacionpasajeroService', () => {
  let service: CalificacionpasajeroService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CalificacionpasajeroService],
    }).compile();

    service = module.get<CalificacionpasajeroService>(CalificacionpasajeroService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
