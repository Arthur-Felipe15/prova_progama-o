import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Cliente } from './cliente.entity';
import { Filme } from './filme.entity';

@Entity({ name: 'locacoes' })
export class Locacao {
  @PrimaryColumn({ name: 'locacao', type: 'double' })
  id: number;

  @ManyToOne(() => Filme, (filme) => filme.locacoes, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'filme' })
  filme?: Filme | null;

  @ManyToOne(() => Cliente, (cliente) => cliente.locacoes, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'cliente' })
  cliente?: Cliente | null;

  @Column({ type: 'timestamp' })
  emissao: Date;

  @Column({ type: 'timestamp', nullable: true })
  documentacao?: Date | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  valor?: string | null;
}
