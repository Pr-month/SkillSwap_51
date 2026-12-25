import { userGender, userRole } from 'src/common/enums/users.enums';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Skill } from '../../skills/entities/skill.entity';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;
    
    @Column({ unique: true })
    email: string;

    @Exclude()
    @Column({
    type: 'varchar',
    length: 255,
    select: false,        
    })
    password: string;

    @Column()
    about: string;

    @Column({ type: 'date' })
    birthdate: Date;

    @Column()
    city: string;

    @Column({ type: 'enum', enum: userGender, default: userGender.NOT_SPECIFIED })
    gender: string;

    @Column()
    avatar: string;

    @OneToMany(() => Skill, (skill) => skill.owner)
    skills: Skills[];

    @Column()
    wantToLearn: WantToLearn[]; //Настроить связь entity wanttolearn

    @ManyToMany(() => Skill)
    @JoinTable()
    favoriteSkills: Skills[];

    @Column({ type: 'enum', enum: userRole, default: userRole.USER })
    role: string;

    @Exclude()
    @Column({ nullable: true })
    refreshToken: string | null;
}
