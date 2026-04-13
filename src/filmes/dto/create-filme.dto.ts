import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

export class CreateFilmeDto {
  @IsOptional()
  @IsInt()
  estilo?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  nome: string;

  @IsString()
  @Length(4, 4)
  ano: string;

  @IsString()
  @Length(1, 3)
  duracao: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(45)
  foto: string;

  @IsOptional()
  @IsString()
  sinopse?: string;

  @IsOptional()
  @IsString()
  @MaxLength(45)
  video?: string;
}
