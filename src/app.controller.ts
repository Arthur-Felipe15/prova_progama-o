import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getStatus() {
    return {
      message: 'API de filmes ativa',
      endpoints: {
        create: 'POST /filmes',
        readById: 'GET /filmes/:id',
        readByName: 'GET /filmes?nome=matrix',
        update: 'PATCH /filmes/:id',
        delete: 'DELETE /filmes/:id?modo=logico|fisico',
      },
    };
  }
}
