// boolean.transformer.ts
import { Transform } from 'class-transformer'

export function BooleanTransformer(): PropertyDecorator {
    const result = Transform(({ value }) => {
        console.log('val: ', value)
        if (value === 'true') {
            return true
        } else if (value === 'false') {
            return false
        } else {
            return undefined
        }
    })

    console.log('res: ', result)
    return result
}
