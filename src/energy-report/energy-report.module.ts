import { Module } from '@nestjs/common';
import { EnergyReportController } from './energy-report.controller';
import { EnergyReportService } from './energy-report.service';

@Module({
  controllers: [EnergyReportController],
  providers: [EnergyReportService]
})
export class EnergyReportModule {}
