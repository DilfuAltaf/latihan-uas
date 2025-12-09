import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Tasks } from 'src/tasks/tasks.entity';
export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host:"localhost",
  port: Number(process.env.DB_PORT), 
  username: process.env.DB_USERNAME, 
  password: process.env.DB_PASSWORD, 
  database: process.env.DB_DATABASE,
  entities: [Tasks],
  synchronize: true,
  logging: true,
};

console.log(typeOrmConfig.username)