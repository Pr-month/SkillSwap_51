import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  // Родительская категория - для подкатегорий
  @ManyToOne(() => Category, (category) => category.children, { nullable: true })
  @JoinColumn({ name: 'parentId' })
  parent!: Category | null;

  @Column({ nullable: true })
  parentId!: number | null;

  @OneToMany(() => Category, (category) => category.parent)
  children!: Category[];
}