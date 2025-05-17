import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';



@Entity('energy_reports')
export class EnergyReport {
    @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({
    name: 'timestamp',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  timestamp: Date;

  @Column('float', { name: 'power', default: 0 })
  power: number;

  @Column('float', { name: 'current', default: 0 })
  current: number;

  @Column('float', { name: 'voltage', default: 0 })
  voltage: number;

  @Column('float', { name: 'frequency', default: 0 })
  frequency: number;

  @Column('float', { name: 'energy', default: 0 })
  energy: number;

  @Column('float', { name: 'e1', default: 0 })
  e1: number;

  @Column('float', { name: 'total_cost', default: 0 })
  totalCost: number;

  @Column('float', { name: 'minute_cost', default: 0 })
  minuteCost: number;
}
