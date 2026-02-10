import { IsUniqueConstraint } from 'src/utils/custom-validation/custom-unique-decorator'

import { ValidationOptions, registerDecorator } from 'class-validator'

export type IsUniqueInterface = {
    tableName: string
    column: string
}

/**
 * @description Custom decorator to check if the value is unique in the database
 * @param {IsUniqueInterface} options
 * @param {ValidationOptions} validationOptions
 * @returns {Function}
 */
export function isUnique(
    options: IsUniqueInterface,
    validationOptions?: ValidationOptions,
): (object: object, propertyName: string) => void {
    return function (object: object, propertyName: string): void {
        registerDecorator({
            name: 'isUnique',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints: [options],
            validator: IsUniqueConstraint,
        })
    }
}
