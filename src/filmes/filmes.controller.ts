import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { QueryFilmeDto } from './dto/query-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
import { DeleteMode } from './filmes.service';
import { FilmesService } from './filmes.service';

@Controller('filmes')
export class FilmesController {
  constructor(private readonly filmesService: FilmesService) {}

  @Post()
  create(@Body() createFilmeDto: CreateFilmeDto) {
    return this.filmesService.create(createFilmeDto);
  }

  @Get()
  findAll(@Query() query: QueryFilmeDto) {
    return this.filmesService.findAll(query.nome);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.filmesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFilmeDto: UpdateFilmeDto,
  ) {
    return this.filmesService.update(id, updateFilmeDto);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Query('modo') modo?: string,
  ) {
    if (modo && modo !== 'logico' && modo !== 'fisico') {
      throw new BadRequestException(
        'O parâmetro modo deve ser "logico" ou "fisico".',
      );
    }

    return this.filmesService.remove(id, modo as DeleteMode | undefined);
  }
}
