import { Injectable } from "@nestjs/common";
import { IUser } from "../interface/user.interface.js";
import { User, UserModel } from "../model/user.model.js";
import { DataBaseRepository } from "./base.repository.js";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

@Injectable()
export class UserRepository extends DataBaseRepository<IUser> {
    constructor(@InjectModel(User.name)protected readonly model:Model<IUser>) {
        super(model);
    }
}
