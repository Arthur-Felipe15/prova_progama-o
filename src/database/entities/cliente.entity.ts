import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Locacao } from './locacao.entity';

@Entity({ name: 'clientes' })
export class Cliente {
  @PrimaryGeneratedColumn({ name: 'clientes', type: 'bigint' })
  id: string;

  @Column({ type: 'char', length: 30 })
  nome: string;

  @Column({ type: 'char', length: 40, nullable: true })
  endereco?: string | null;

  @Column({ type: 'char', length: 15 })
  fone: string;

  @OneToMany(() => Locacao, (locacao) => locacao.cliente)
  locacoes: Locacao[];
}
