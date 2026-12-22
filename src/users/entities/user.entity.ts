import { userGender, userRole } from 'src/common/enums/users.enums';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Exclude } from 'class-transformer';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name:string
    
    @Column({unique:true})
    email: string

    @Exclude()
    @Column({
    type: 'varchar',
    length: 255,
    select: false,        
    })
    password: string

    @Column()
    about: string

    @Column({ type: 'date'})
    birthdate: Date

    @Column()
    city:string

    @Column({type: 'enum', enum: userGender, default: userGender.NOT_SPECIFIED})
    gender: string

    @Column()
    avatar:string

    @Column()
    skills: Skills[] //Настроить связь entity skills

    @Column()
    wantToLearn: WantToLearn[] //Настроить связь entity wanttolearn

    @Column()
    favoriteSkills: Skills[] //Настроить связь через skills 

    @Column({type: 'enum', enum: userRole, default: userRole.USER})
    role:string;

    @Exclude()
    @Column({ nullable: true })
    refreshToken: string | null;
}
