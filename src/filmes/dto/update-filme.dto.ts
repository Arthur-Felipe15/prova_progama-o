import {
  IsInt,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

export class UpdateFilmeDto {
  @IsOptional()
  @IsInt()
  estilo?: number;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  nome?: string;

  @IsOptional()
  @IsString()
  @Length(4, 4)
  ano?: string;

  @IsOptional()
  @IsString()
  @Length(1, 3)
  duracao?: string;

  @IsOptional()
  @IsString()
  @MaxLength(45)
  foto?: string;

  @IsOptional()
  @IsString()
  sinopse?: string;

  @IsOptional()
  @IsString()
  @MaxLength(45)
  video?: string;
}
