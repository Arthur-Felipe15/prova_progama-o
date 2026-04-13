import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './database/entities/cliente.entity';
import { Filme } from './database/entities/filme.entity';
import { Locacao } from './database/entities/locacao.entity';
import { AppController } from './app.controller';
import { FilmesModule } from './filmes/filmes.module';

const isSqlite = process.env.DB_TYPE === 'sqlite';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: isSqlite ? 'sqlite' : 'mysql',
      ...(isSqlite
        ? {
            database: process.env.DB_DATABASE ?? ':memory:',
          }
        : {
            host: process.env.DB_HOST ?? 'localhost',
            port: parseInt(process.env.DB_PORT ?? '3306', 10),
            username: process.env.DB_USERNAME ?? 'root',
            password: process.env.DB_PASSWORD ?? '',
            database: process.env.DB_DATABASE ?? 'locadora',
          }),
      entities: [Filme, Cliente, Locacao],
      synchronize: false,
    }),
    FilmesModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
