import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Locacao } from './locacao.entity';

@Entity({ name: 'filmes' })
export class Filme {
  @PrimaryGeneratedColumn({ name: 'filmes', type: 'int' })
  id: number;

  @Column({ type: 'tinyint', nullable: true })
  estilo?: number | null;

  @Column({ type: 'char', length: 30 })
  nome: string;

  @Column({ type: 'char', length: 4 })
  ano: string;

  @Column({ type: 'char', length: 3 })
  duracao: string;

  @Column({ type: 'varchar', length: 45 })
  foto: string;

  @Column({ type: 'longtext', nullable: true })
  sinopse?: string | null;

  @Column({ type: 'varchar', length: 45, nullable: true })
  video?: string | null;

  @Column({ type: 'boolean', default: true })
  ativo: boolean;

  @OneToMany(() => Locacao, (locacao) => locacao.filme)
  locacoes: Locacao[];
}
