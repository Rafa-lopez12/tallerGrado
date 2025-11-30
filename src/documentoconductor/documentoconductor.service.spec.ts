import { Test, TestingModule } from '@nestjs/testing';
import { DocumentoconductorService } from './documentoconductor.service';

describe('DocumentoconductorService', () => {
  let service: DocumentoconductorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DocumentoconductorService],
    }).compile();

    service = module.get<DocumentoconductorService>(DocumentoconductorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
