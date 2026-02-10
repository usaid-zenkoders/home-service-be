import * as crypto from 'crypto'

const IV_LENGTH = 16 // Length of initialization vector

/**
 * @description Encrypts a string using AES-256-GCM
 * @param text
 * @returns string
 */
export function encrypt(text: string, encryptionKey: string): string {
    const iv = crypto.randomBytes(IV_LENGTH)
    const cipher = crypto.createCipheriv('aes-256-gcm', Buffer.from(encryptionKey, 'hex'), iv)

    let encrypted = cipher.update(text, 'utf8', 'hex')
    encrypted += cipher.final('hex')

    const authTag = cipher.getAuthTag().toString('hex')
    return `${iv.toString('hex')}:${authTag}:${encrypted}`
}
