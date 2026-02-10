import * as crypto from 'crypto'

/**
 * @description Decrypts a string using AES-256-GCM
 * @param text
 * @returns string
 */
export function decrypt(text: string, encryptionKey: string): string {
    const [ivHex, authTagHex, encryptedText] = text.split(':')

    const decipher = crypto.createDecipheriv(
        'aes-256-gcm',
        Buffer.from(encryptionKey, 'hex'),
        Buffer.from(ivHex, 'hex'),
    )

    decipher.setAuthTag(Buffer.from(authTagHex, 'hex'))

    let decrypted = decipher.update(encryptedText, 'hex', 'utf8')
    decrypted += decipher.final('utf8')

    return decrypted
}
