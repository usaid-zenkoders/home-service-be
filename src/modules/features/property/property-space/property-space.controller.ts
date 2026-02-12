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
import { PropertySpaceService } from "./property-space.service";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { BaseSpaceDto, CreateSpaceDto } from "./dtos/create-space.dto";
import { SetupSpaceDto } from "./dtos/setup-space.dto";
import { UUID_VALIDATION_ERROR } from "src/utils/constants";
import { GetPropertySpacesDto } from "./dtos/get-property-spaces.dto";
import { AuthenticatedRequest, AuthorizationHeader } from "src/types/common";
import { AuthenticatedGuard } from "src/modules/core/auth/guards/authenticated.guard";
@ApiTags("Property - Space")
@ApiBearerAuth(AuthorizationHeader.BEARER)
@UseGuards(AuthenticatedGuard)
@Controller("property/:propertyId/space")
export class PropertySpaceController {
  constructor(private readonly propertySpaceService: PropertySpaceService) {}

  @ApiOperation({ summary: "Create a single space in a property" })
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
    @Body() data: CreateSpaceDto,
  ): ReturnType<typeof this.propertySpaceService.createSingleSpace> {
    return await this.propertySpaceService.createSingleSpace(data, propertyId);
  }
  @ApiOperation({ summary: "Setup multiple spaces in a property" })
  @Post("bulk")
  async bulkCreate(
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,
    @Body() data: SetupSpaceDto,
  ): ReturnType<typeof this.propertySpaceService.createManySpaces> {
    return await this.propertySpaceService.createManySpaces(data, propertyId);
  }

  @ApiOperation({ summary: "Get property spaces" })
  @Get()
  async getPropertySpaces(
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,
    @Query() queryParams: GetPropertySpacesDto,
    @Req() { user }: AuthenticatedRequest,
  ): ReturnType<typeof this.propertySpaceService.getPropertySpaces> {
    return await this.propertySpaceService.getPropertySpaces(
      propertyId,
      queryParams,
      user.id,
    );
  }
  @ApiOperation({ summary: "Get property sub-spaces" })
  @Get(":id/sub-spaces")
  async getPropertySubSpaces(
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,

    @Param(
      "id",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Space Id")),
      }),
    )
    id: string,
  ): ReturnType<typeof this.propertySpaceService.getPropertySubSpaces> {
    return await this.propertySpaceService.getPropertySubSpaces(propertyId, id);
  }
  @ApiOperation({ summary: "Get property breadcrumbs" })
  @Get(":id/breadcrumbs")
  async getPropertyBreadCrumbs(
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,

    @Param(
      "id",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Space Id")),
      }),
    )
    id: string,
  ): ReturnType<typeof this.propertySpaceService.getBreadCrumbsData> {
    return await this.propertySpaceService.getBreadCrumbsData(propertyId, id);
  }

  @ApiOperation({ summary: "Update a space" })
  @Patch("/:id")
  async update(
    @Body() { name }: BaseSpaceDto,
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,
    @Param(
      "id",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Space Id")),
      }),
    )
    id: string,
  ): ReturnType<typeof this.propertySpaceService.updateSpace> {
    return await this.propertySpaceService.updateSpace(id, propertyId, name);
  }

  @ApiOperation({ summary: "Delete Space " })
  @Delete("/:id")
  async delete(
    @Param(
      "propertyId",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Property Id")),
      }),
    )
    propertyId: string,
    @Param(
      "id",
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException(UUID_VALIDATION_ERROR("Space Id")),
      }),
    )
    id: string,
  ): ReturnType<typeof this.propertySpaceService.deleteSpace> {
    return await this.propertySpaceService.deleteSpace(propertyId, id);
  }
}
