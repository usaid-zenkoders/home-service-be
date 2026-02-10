import { Module } from '@nestjs/common'
import { ConfigModule as NestConfigModule } from '@nestjs/config'

import { validationSchema } from './config.schema'

import appConfig from './loaders/app.config'
import dbConfigLoader from './loaders/db.config'
import smtpConfigLoader from './loaders/mail.config'
import awsConfig from './loaders/aws.config'
import googleConfig from './loaders/google.config'

@Module({
    imports: [
        NestConfigModule.forRoot({
            isGlobal: true,
            load: [appConfig, dbConfigLoader, smtpConfigLoader, googleConfig, awsConfig],
            envFilePath: '.env',
            ignoreEnvFile: false,
            validate: validationSchema.parse,
        }),
    ],
})
export class ConfigModule {}
