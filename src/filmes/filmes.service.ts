import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Filme } from '../database/entities/filme.entity';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';

export type DeleteMode = 'logico' | 'fisico';

@Injectable()
export class FilmesService {
  constructor(
    @InjectRepository(Filme)
    private readonly filmesRepository: Repository<Filme>,
  ) {}

  async create(createFilmeDto: CreateFilmeDto): Promise<Filme> {
    const filme = this.filmesRepository.create({
      ...createFilmeDto,
      ativo: true,
    });

    return this.filmesRepository.save(filme);
  }

  async findAll(nome?: string): Promise<Filme[]> {
    if (nome) {
      return this.filmesRepository.find({
        where: {
          nome: Like(`%${nome}%`),
          ativo: true,
        },
        order: { nome: 'ASC' },
      });
    }

    return this.filmesRepository.find({
      where: { ativo: true },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Filme> {
    const filme = await this.filmesRepository.findOne({
      where: { id, ativo: true },
    });

    if (!filme) {
      throw new NotFoundException(`Filme ${id} não encontrado.`);
    }

    return filme;
  }

  async update(id: number, updateFilmeDto: UpdateFilmeDto): Promise<Filme> {
    const filme = await this.findOne(id);
    const atualizado = this.filmesRepository.merge(filme, updateFilmeDto);

    return this.filmesRepository.save(atualizado);
  }

  async remove(id: number, modo: DeleteMode = 'logico') {
    const filme = await this.findOne(id);

    if (modo === 'fisico') {
      await this.filmesRepository.remove(filme);

      return {
        message: `Filme ${id} removido fisicamente com sucesso.`,
      };
    }

    filme.ativo = false;
    await this.filmesRepository.save(filme);

    return {
      message: `Filme ${id} removido logicamente com sucesso.`,
    };
  }
}
