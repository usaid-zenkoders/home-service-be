import { registerAs } from '@nestjs/config'
import { Logger } from '@nestjs/common'

export default registerAs('postgres', () => {
    const postgres = {
        host: process.env.POSTGRES_HOST,
        port: +parseInt(process.env.POSTGRES_PORT || '', 10),
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DATABASE,
        ssl: process.env.POSTGRES_SSL,
    }

    Logger.log(`DATABASE CONFIG:
Host: ${postgres.host}
Database: ${postgres.database}
    `)

    return postgres
})
