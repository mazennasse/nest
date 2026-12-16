import {
  Allow,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsStrongPassword,
  Length,
  ValidateIf,
  
} from 'class-validator';
import { isMatch } from '../../../common/decorator/ismatch.decorator.js';



export class LoginpDto {
 

  @IsStrongPassword({ minUppercase: 2 })
  password: string;

  @IsEmail()
  email: string;


}


export class SignupDto extends LoginpDto {
    @IsNotEmpty()
    @Length(5, 60)
    username: string;

    @IsOptional()
    @IsPhoneNumber("EG")
    phone?: string;

    @ValidateIf((val) => val.password)
    @isMatch("password")
    confirmPassword: string;
}