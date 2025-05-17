import { Test, TestingModule } from '@nestjs/testing';
import { EnergyReportService } from './energy-report.service';

describe('EnergyReportService', () => {
  let service: EnergyReportService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EnergyReportService],
    }).compile();

    service = module.get<EnergyReportService>(EnergyReportService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
