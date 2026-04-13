import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppController } from './../src/app.controller';
import { FilmesController } from './../src/filmes/filmes.controller';
import { FilmesService } from './../src/filmes/filmes.service';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  const filmes: any[] = [];
  let nextId = 1;

  const filmesServiceMock = {
    create: jest.fn((payload) => {
      const filme = {
        id: nextId++,
        ativo: true,
        estilo: payload.estilo ?? null,
        nome: payload.nome,
        ano: payload.ano,
        duracao: payload.duracao,
        foto: payload.foto,
        sinopse: payload.sinopse ?? null,
        video: payload.video ?? null,
      };

      filmes.push(filme);
      return filme;
    }),
    findAll: jest.fn((nome?: string) => {
      if (!nome) {
        return filmes.filter((filme) => filme.ativo);
      }

      return filmes.filter(
        (filme) =>
          filme.ativo &&
          filme.nome.toLowerCase().includes(nome.toLowerCase()),
      );
    }),
    findOne: jest.fn((id: number) => {
      const filme = filmes.find((item) => item.id === id && item.ativo);

      if (!filme) {
        throw new Error('Filme não encontrado');
      }

      return filme;
    }),
    update: jest.fn((id: number, payload) => {
      const filme = filmes.find((item) => item.id === id && item.ativo);

      if (!filme) {
        throw new Error('Filme não encontrado');
      }

      Object.assign(filme, payload);
      return filme;
    }),
    remove: jest.fn((id: number, modo?: 'logico' | 'fisico') => {
      const filmeIndex = filmes.findIndex((item) => item.id === id && item.ativo);

      if (filmeIndex === -1) {
        throw new Error('Filme não encontrado');
      }

      if (modo === 'fisico') {
        filmes.splice(filmeIndex, 1);
        return { message: `Filme ${id} removido fisicamente com sucesso.` };
      }

      filmes[filmeIndex].ativo = false;
      return { message: `Filme ${id} removido logicamente com sucesso.` };
    }),
  };

  beforeEach(async () => {
    filmes.length = 0;
    nextId = 1;
    jest.clearAllMocks();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [AppController, FilmesController],
      providers: [
        {
          provide: FilmesService,
          useValue: filmesServiceMock,
        },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect({
        message: 'API de filmes ativa',
        endpoints: {
          create: 'POST /filmes',
          readById: 'GET /filmes/:id',
          readByName: 'GET /filmes?nome=matrix',
          update: 'PATCH /filmes/:id',
          delete: 'DELETE /filmes/:id?modo=logico|fisico',
        },
      });
  });

  it('/filmes (POST, GET, PATCH, DELETE)', async () => {
    const created = await request(app.getHttpServer())
      .post('/filmes')
      .send({
        nome: 'Matrix',
        ano: '1999',
        duracao: '136',
        foto: 'matrix.jpg',
        sinopse: 'Neo descobre a verdade sobre a Matrix.',
        video: 'matrix-trailer.mp4',
      })
      .expect(201);

    const id = created.body.id;

    await request(app.getHttpServer())
      .get(`/filmes/${id}`)
      .expect(200)
      .expect((response) => {
        expect(response.body.nome).toBe('Matrix');
      });

    await request(app.getHttpServer())
      .get('/filmes?nome=Mat')
      .expect(200)
      .expect((response) => {
        expect(response.body).toHaveLength(1);
      });

    await request(app.getHttpServer())
      .patch(`/filmes/${id}`)
      .send({ nome: 'Matrix Reloaded' })
      .expect(200)
      .expect((response) => {
        expect(response.body.nome).toBe('Matrix Reloaded');
      });

    await request(app.getHttpServer())
      .delete(`/filmes/${id}`)
      .expect(200)
      .expect({
        message: `Filme ${id} removido logicamente com sucesso.`,
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
