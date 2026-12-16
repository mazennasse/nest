import { ProviderEnum } from "../enum/provider.enum.js";
import { Role } from "../enum/role.js";
import { AccountStatusEnum, GenderEnum } from "../enum/user.gender.js";


export interface IUser {
    status?:AccountStatusEnum
    changeStatusAt?:Date

    firstName: string;
    LastName: string;
    username?: string;

    email: string;
    password: string;
    isPrivate: boolean;

    gender: GenderEnum;
    role: Role;
    provider: ProviderEnum;
    twoStepVerification: boolean;

    phone?: string;
    DOB?: Date;
    confirmEmail?: Date;
    image?: string;
    
    changeCredintailsTime?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

