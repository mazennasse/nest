import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { ZodType } from "zod";

@Injectable()
export class CValidationType implements PipeTransform{
    constructor(private readonly schema:ZodType){}
    transform(value: any, metadata: ArgumentMetadata) {

        

        const validatorResult = this.schema.safeParse(value)

        if (!validatorResult.success) {
            throw new BadRequestException({
                message:"validation error",
                cause:{
                    issues:validatorResult.error.issues
                }
            }
               
            )
        }

        
       
        return validatorResult
    }
}