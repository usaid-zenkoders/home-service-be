import { registerAs } from '@nestjs/config'
import { Logger } from '@nestjs/common'

export default registerAs('mail', () => {
    const mailConfig = {
        host: process.env.SMTP_HOST,
        port: +parseInt(process.env.SMTP_PORT || '', 10),
        email: process.env.SMTP_USER,
        password: process.env.SMTP_PASSWORD,
    }

    Logger.log(`MAIL CONFIG:
Host: ${mailConfig.host}
Email: ${mailConfig.email}
    `)

    return mailConfig
})
