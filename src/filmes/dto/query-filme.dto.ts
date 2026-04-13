import { IsOptional, IsString, MaxLength } from 'class-validator';

export class QueryFilmeDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  nome?: string;
}
