import { Module } from '@nestjs/common';
import { SpaceItemsService } from './space-items.service';
import { SpaceItemsController } from './space-items.controller';

@Module({
  controllers: [SpaceItemsController],
  providers: [SpaceItemsService],
})
export class SpaceItemsModule {}
