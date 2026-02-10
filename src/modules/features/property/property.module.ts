import { Module } from "@nestjs/common";
import { PropertyService } from "./property.service";
import { PropertyController } from "./property.controller";
import { PropertySpaceModule } from "./property-space/property-space.module";

@Module({
  controllers: [PropertyController],
  providers: [PropertyService],
  imports: [PropertySpaceModule],
})
export class PropertyModule {}
