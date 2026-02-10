import {
    registerDecorator,
    ValidationArguments,
    ValidationOptions,
    ValidatorConstraint,
    ValidatorConstraintInterface,
} from 'class-validator'

export function PasswordMatch(property: string, validationOptions?: ValidationOptions) {
    return (object: object, propertyName: string): void => {
        registerDecorator({
            target: object.constructor,
            propertyName,
            options: validationOptions,
            constraints: [property],
            validator: MatchConstraint,
        })
    }
}

@ValidatorConstraint({ name: 'Match' })
export class MatchConstraint implements ValidatorConstraintInterface {
    validate<T>(value: T, args: ValidationArguments): boolean {
        const [relatedPropertyName] = args.constraints
        const relatedValue = (args.object as { [key: string]: string })[relatedPropertyName]
        return value === relatedValue
    }
}
