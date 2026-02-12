import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { PropertyService } from "../property.service";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreatePropertyDto } from "../dtos/create-property.dto";
import { AuthenticatedRequest, AuthorizationHeader } from "src/types/common";
import { AuthenticatedGuard } from "src/modules/core/auth/guards/authenticated.guard";
import { PaginationWithSearchDto } from "src/common-dtos/pagination.dto";
import { UpdatePropertyDto } from "../dtos/update-property.dto";

@ApiTags("Property")
@UseGuards(AuthenticatedGuard)
@ApiBearerAuth(AuthorizationHeader.BEARER)
@Controller("property")
export class PropertyController {
  constructor(private readonly propertyService: PropertyService) {}

  @ApiOperation({ summary: "Create a new property" })
  @Post()
  async create(
    @Body() payload: CreatePropertyDto,
    @Req() { user }: AuthenticatedRequest,
  ): ReturnType<typeof this.propertyService.createProperty> {
    return await this.propertyService.createProperty(
      {
        ...payload,
      },
      user.id,
    );
  }
  @ApiOperation({ summary: "Update existing property" })
  @Patch("/:id")
  async update(
    @Body() payload: UpdatePropertyDto,
    @Param(
      "id",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException("Property Id must be a valid UUID"),
      }),
    )
    id: string,
    @Req() { user }: AuthenticatedRequest,
  ): ReturnType<typeof this.propertyService.updateProperty> {
    return await this.propertyService.updateProperty(
      {
        ...payload,
      },
      id,
      user.id,
    );
  }
  @ApiOperation({ summary: "Get My Created Properties " })
  @Get()
  async findAll(
    @Req() { user }: AuthenticatedRequest,
    @Query() queryParams: PaginationWithSearchDto,
  ): ReturnType<typeof this.propertyService.getProperties> {
    return await this.propertyService.getProperties(user.id, queryParams);
  }

  @ApiOperation({ summary: "Get Property Details " })
  @Get("/:id")
  async findOne(
    @Req() { user }: AuthenticatedRequest,
    @Param(
      "id",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException("Property Id must be a valid UUID"),
      }),
    )
    id: string,
  ): ReturnType<typeof this.propertyService.getPropertyDetails> {
    return await this.propertyService.getPropertyDetails(id, user.id);
  }
  @ApiOperation({ summary: "Delete property " })
  @Delete("/:id")
  async delete(
    @Req() { user }: AuthenticatedRequest,
    @Param(
      "id",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException("Property Id must be a valid UUID"),
      }),
    )
    id: string,
  ): ReturnType<typeof this.propertyService.deleteProperty> {
    return await this.propertyService.deleteProperty(id, user.id);
  }
}
