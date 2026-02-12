import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from "@nestjs/common";
import { PropertyService } from "../property.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreateFloorDto } from "../dtos/create-floor.dto";
import { UUID_VALIDATION_ERROR } from "src/utils/constants";

@ApiTags("Property - Floors")
@Controller("property/:propertyId/floor")
export class PropertyFloorController {
  constructor(private readonly propertyService: PropertyService) {}

  @ApiOperation({ summary: "Create a floor in a property" })
  @Post()
  async create(
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,
    @Body() { name }: CreateFloorDto,
  ): ReturnType<typeof this.propertyService.createFloor> {
    return await this.propertyService.createFloor({ name, propertyId });
  }
  @ApiOperation({ summary: "Get property floors" })
  @Get()
  async getPropertyFloors(
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,
  ): ReturnType<typeof this.propertyService.getPropertyFloors> {
    return await this.propertyService.getPropertyFloors(propertyId);
  }
}
