import { Module } from "@nestjs/common";
import { PropertySpaceService } from "./property-space.service";
import { PropertySpaceController } from "./property-space.controller";
import { SpaceItemsModule } from "./space-items/space-items.module";
import { PropertySpaceRepository } from "./property-space.repository";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PropertySpaceEntity } from "./entities/property-space.entity";
import { PropertyRepository } from "../repositories/property.repository";
import { PropertyEntity } from "../entities/property.entity";

@Module({
  imports: [
    SpaceItemsModule,
    TypeOrmModule.forFeature([PropertySpaceEntity, PropertyEntity]),
  ],
  controllers: [PropertySpaceController],
  providers: [
    PropertySpaceService,
    PropertySpaceRepository,
    PropertyRepository,
  ],
})
export class PropertySpaceModule {}
