import { DataSource } from 'typeorm';
import { config } from '../config';

console.log('./src/modules/**/domain/*.ts');

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: config.database.host,
  port: config.database.port,
  username: config.database.username,
  password: config.database.password,
  database: config.database.database,
  entities: ['./src/modules/**/domain/*.ts'],
  synchronize: true,
  ssl: false,
});
