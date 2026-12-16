import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator"

@ValidatorConstraint({name:"compareTwoValues",async:false})
export class CompareValues implements ValidatorConstraintInterface{

    validate(currentValue: string, validationArguments?: ValidationArguments) {
        if(currentValue!==(validationArguments?.object as Record<string,any>)[validationArguments?.constraints[0]]){
            return false
        }
        return true
        
    }
    defaultMessage(validationArguments?: ValidationArguments): string {
        return `${validationArguments?.property} Miss match with ${validationArguments?.constraints[0]}`
    }
}


export function isMatch(fValue:string,validationOptions?:ValidationOptions){
    return function(object:Object,sValue:string){
        registerDecorator({
            name:"IsMatchWith",
            target:object.constructor,
            propertyName:sValue,
            constraints:[fValue],
            options:validationOptions,
            validator:CompareValues
        })
    }
}