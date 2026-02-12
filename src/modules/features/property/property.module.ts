import { Module } from "@nestjs/common";
import { PropertyService } from "./property.service";
import { PropertyController } from "./controllers/property.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PropertyEntity } from "./entities/property.entity";
import { PropertyFloorEntity } from "./entities/property-floor.entity";
import { PropertySpaceEntity } from "./property-space/entities/property-space.entity";
import { PropertyRepository } from "./repositories/property.repository";
import { PropertyFloorRepository } from "./repositories/property-floor.repository";
import { PropertyFloorController } from "./controllers/property-floor.controller";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PropertyEntity,
      PropertyFloorEntity,
      PropertySpaceEntity,
    ]),
  ],
  controllers: [PropertyController, PropertyFloorController],
  providers: [PropertyService, PropertyRepository, PropertyFloorRepository],
  exports: [PropertyRepository],
})
export class PropertyModule {}
