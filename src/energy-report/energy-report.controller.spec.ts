import { Test, TestingModule } from '@nestjs/testing';
import { EnergyReportController } from './energy-report.controller';

describe('EnergyReportController', () => {
  let controller: EnergyReportController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EnergyReportController],
    }).compile();

    controller = module.get<EnergyReportController>(EnergyReportController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
