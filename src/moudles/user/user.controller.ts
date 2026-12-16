import { Controller, Get } from "@nestjs/common";
import { UserService } from "./user.service.js";

@Controller("/user")
export class UserController{
    constructor(private readonly userService:UserService){}


   @Get()
   async profile() {
    const data=await this.userService.profile()
    return {data}
   }

}