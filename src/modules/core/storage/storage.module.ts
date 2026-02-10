import { FastifyMulterModule } from '@nest-lab/fastify-multer'
import { Module } from '@nestjs/common'

import { StorageService } from './storage.service'

import { StorageController } from './storage.controller'

import { ConfigModule } from '../config/config.module'

@Module({
    imports: [ConfigModule, FastifyMulterModule],
    controllers: [StorageController],
    providers: [StorageService],
    exports: [StorageService],
})
export class StorageModule {}
