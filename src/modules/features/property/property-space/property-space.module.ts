import { Module } from '@nestjs/common';
import { PropertySpaceService } from './property-space.service';
import { PropertySpaceController } from './property-space.controller';
import { SpaceItemsModule } from './space-items/space-items.module';

@Module({
  controllers: [PropertySpaceController],
  providers: [PropertySpaceService],
  imports: [SpaceItemsModule],
})
export class PropertySpaceModule {}
