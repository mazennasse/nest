import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller.js";
import { AuthenticationService } from "./authentication.service.js";
import { MongooseModule } from "@nestjs/mongoose";
import { User, UserModel, UserSchema } from "../../common/model/user.model.js";
import { UserRepository } from "../../common/repository/user.repository.js";
import { SecuritySerivce } from "../../common/moudle/security.service.js";
import { SecurityMoudle } from "../../common/moudle/security.moudle.js";

@Module({
    imports:[UserModel,SecurityMoudle],
    controllers:[AuthenticationController],
    providers:[AuthenticationService,UserRepository],
    exports:[AuthenticationService]
})
export class AuthenticationMoudle{}