import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { LoginpDto, SignupDto } from "./dto/authentication.dto.js";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "../../common/model/user.model.js";
import { Model } from "mongoose";
import { IUser } from "../../common/interface/user.interface.js";
import { UserRepository } from "../../common/repository/user.repository.js";
import { ProviderEnum } from "../../common/enum/provider.enum.js";
import { SecuritySerivce } from "../../common/moudle/security.service.js";


@Injectable()
export class AuthenticationService{
    constructor(
        private userRepository:UserRepository,
        private readonly securityService:SecuritySerivce
     ){}

   

     async signup ({email,password,username,phone}:SignupDto):Promise<IUser>{
        const exisit =await this.userRepository.findOne({
            filter:{
                email
            }
        })
        if(exisit){
            throw new BadRequestException("already exisits")
        }
        const user=await this.userRepository.createOne({data:{
            email,password,username,phone
        }})

        return user.toJSON()

    }




    
 async login  ({ email, password }:LoginpDto): Promise<IUser>   {
  const account = await this.userRepository.findOne({
    filter: {
      email,
      provider: ProviderEnum.SYSTEM,
    },
  });

  if (!account) {
    throw new NotFoundException("this email is not found");
  }
    const match = await this.securityService.compare(password, account.password);
    
  if (!match) {
    throw new UnauthorizedException("invalid login");
  }



  return account.toJSON()
//   if(!account.confirmEmail){
//     throw new ConflictException("this email is not verfiyed")
//   }



//   await this.notificaionService.sendNotifications({
//     tokens:await this.notificaionService.getFCMs({userId:account._id}),
//     notification:{
//       title:"login session",
//       body:"new login"
//     }
//   })

  
//   if(FCM){
//      await this.notificaionService.addFCM({userId:account._id,FCM})

//   }

//   return await this.tokenService.createCredintialsLogin({
//     user: {
//         _id: account._id,
//         role: account.role,
//     },
//     issuer,
// });
};






}