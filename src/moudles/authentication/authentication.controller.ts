import { Body, Controller, HttpCode, HttpStatus, Post, StandardSchemaValidationPipe, UsePipes, ValidationPipe } from "@nestjs/common";
import type { Request,Response } from "express";
import { AuthenticationService } from "./authentication.service.js";
import { CValidationType } from "../../common/pipe/custom.validation.js";
import * as validator from "./authentication.validation.js"
import { LoginpDto, SignupDto } from "./dto/authentication.dto.js";

@Controller("/auth")
export class AuthenticationController{
    constructor(private readonly authenticationService:AuthenticationService){}
    @HttpCode(HttpStatus.OK)
    @Post("/login")
    async login(
        @Body(ValidationPipe) body:LoginpDto
    ){
        const{email,password}=body
        const data=await this.authenticationService.login({email,password})
        
        return{message:"login done",data}
    }



    @Post("/signup")
    async signup(
        @Body( ValidationPipe) body:SignupDto
    ){
        const data = await this.authenticationService.signup(body)
        return {message:"done",data}
        
        
    }


    
}