import { AppController } from './app.controller';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(() => {
    appController = new AppController();
  });

  describe('root', () => {
    it('should return the API status payload', () => {
      expect(appController.getStatus()).toEqual({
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
  });
});
