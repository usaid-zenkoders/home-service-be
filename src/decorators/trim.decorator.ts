import { Transform, TransformFnParams, TransformOptions } from 'class-transformer'

/**
 * Options to customize the trimming behavior of a string property.
 */
export interface TrimOptions {
    /**
     * The strategy to use when trimming the string.
     *
     * - 'start': Trim whitespace from the start of the string.
     * - 'end': Trim whitespace from the end of the string.
     * - 'both': Trim whitespace from both ends of the string.
     *
     * @default "both"
     */
    strategy?: 'start' | 'end' | 'both'
}

/**
 * A property decorator that applies string trimming based on the specified options.
 *
 * @param {TrimOptions} [options] - Options to control the trimming behavior.
 * @param {TransformOptions} [transformOptions] - Additional options for class-transformer's Transform decorator.
 * @returns A property decorator function.
 */
export function Trim(
    options?: TrimOptions,
    transformOptions?: TransformOptions,
): (target: object, propertyKey: string | symbol) => void {
    return Transform(({ value }: TransformFnParams): unknown => {
        // If the value is not a string, return it unchanged.
        if (typeof value !== 'string') {
            return value
        }

        // Apply the appropriate trimming strategy.
        switch (options?.strategy) {
            case 'start':
                return value.trimStart()
            case 'end':
                return value.trimEnd()
            default:
                return value.trim()
        }
    }, transformOptions)
}
