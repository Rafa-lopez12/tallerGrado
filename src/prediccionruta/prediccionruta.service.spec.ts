import { Test, TestingModule } from '@nestjs/testing';
import { PrediccionrutaService } from './prediccionruta.service';

describe('PrediccionrutaService', () => {
  let service: PrediccionrutaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrediccionrutaService],
    }).compile();

    service = module.get<PrediccionrutaService>(PrediccionrutaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
