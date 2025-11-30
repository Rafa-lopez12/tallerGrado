import { Test, TestingModule } from '@nestjs/testing';
import { CalificacionconductorService } from './calificacionconductor.service';

describe('CalificacionconductorService', () => {
  let service: CalificacionconductorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CalificacionconductorService],
    }).compile();

    service = module.get<CalificacionconductorService>(CalificacionconductorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
