import { Injectable } from "@nestjs/common";
import { DataSource } from 'typeorm'
import { User } from "../entities/user.entity";

@Injectable()
export class usersRepository {
    constructor(private readonly dataSource: DataSource) {}

    async getUsers(): Promise<User[]> {
        const users = await this.dataSource.getRepository(User).find()
        return users
    }
}