import { Column, PrimaryGeneratedColumn } from 'typeorm';

const date = new Date().getTime();

export abstract class BaseDomain {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'bigint',
    name: 'creationDate',
    default: date,
  })
  creationDate: number;

  @Column({
    type: 'bigint',
    name: 'lastUpdate',
    default: date,
  })
  lastUpdate: number;
}
