import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from "@nestjs/common";
import { PropertyRepository } from "./repositories/property.repository";
import { PropertyFloorRepository } from "./repositories/property-floor.repository";
import { PropertyFloorEntity } from "./entities/property-floor.entity";
import {
  BreadCrumbsData,
  IPaginatedResponse,
  IResponse,
} from "src/types/common";
import { DataSource, DeepPartial, ILike, Or } from "typeorm";
import { PropertyEntity } from "./entities/property.entity";
import { CreatePropertyDto } from "./dtos/create-property.dto";
import { PaginationWithSearchDto } from "src/common-dtos/pagination.dto";
import { applyPagination } from "src/utils/apply-pagination";
import { UpdatePropertyDto } from "./dtos/update-property.dto";

@Injectable()
export class PropertyService {
  private readonly logger = new Logger(PropertyService.name);
  constructor(
    private readonly propertyRepository: PropertyRepository,
    private readonly datasource: DataSource,
    private readonly propertyFloorRepository: PropertyFloorRepository,
  ) {}

  async createFloor(
    data: DeepPartial<PropertyFloorEntity>,
  ): Promise<IResponse<PropertyFloorEntity>> {
    // Check for conflict (same name floor in same property)
    await this.propertyFloorRepository.findbyNameOrThrow(
      data.name as string,
      data.propertyId as string,
    );
    const floor = await this.propertyFloorRepository.create(data);
    return {
      message: "Floor created successfully",
      success: true,
      data: floor,
    };
  }

  async getPropertyFloors(propertyId: string) {
    return await this.propertyFloorRepository.findAll({
      where: { propertyId },
      select: { id: true, name: true },
    });
  }

  async createManyFloors(names: string[], propertyId: string) {
    // Check for conflict (same name floor in same property)
    await this.propertyFloorRepository.findManybyNameOrThrow(names, propertyId);

    // 2. Prepare data
    const floorData = names.map((name) => ({ name, propertyId }));

    // 3. Bulk create
    await this.propertyFloorRepository.bulkCreate(floorData);

    return;
  }

  async createProperty(
    data: CreatePropertyDto,
    createdBy: string,
  ): Promise<IResponse> {
    try {
      const { floors, ...propertyPayload } = data;

      await this.propertyRepository.findByNameAndOwnerOrThrow(
        propertyPayload.name,
        createdBy,
      );

      const property = await this.propertyRepository.create({
        ...propertyPayload,
        createdBy,
      });

      await this.createManyFloors(floors, property.id);

      return { success: true, message: "Property created successfully" };
    } catch (error) {
      this.logger.log("Create Property Error", error.message);
      throw new BadRequestException(
        error?.response?.message ??
          error?.message ??
          "Error while creating property",
      );
    }
  }
  async updateProperty(
    data: UpdatePropertyDto,
    propertyId: string,
    createdBy: string,
  ): Promise<IResponse> {
    try {
      const property = await this.propertyRepository.findOneByIdAndOwnerOrFail(
        propertyId,
        createdBy,
        {
          id: true,
          type: true,
          otherType: true,
          squareFootage: true,
          name: true,
          address: true,
          matterportLink: true,
          floors: { id: true, name: true },
        },
        { floors: true },
      );

      const { floors, ...propertyPayload } = data;

      await this.propertyRepository.findByNameAndOwnerOrThrow(
        property.name,
        createdBy,
        propertyId,
      );

      await Promise.all([
        this.propertyRepository.update(propertyId, {
          ...propertyPayload,
        }),
        this.propertyFloorRepository.syncFloors(
          floors ?? property.floors.map((f) => f.name),
          propertyId,
        ),
      ]);

      // await this.propertyFloorRepository.in(floors, property.id);

      return { success: true, message: "Property updated successfully" };
    } catch (error) {
      this.logger.log("Create Property Error", error.message);
      throw new BadRequestException(
        error?.response?.message ??
          error?.message ??
          "Error while creating property",
      );
    }
  }

  async getProperties(
    createdBy: string,
    queryParams: PaginationWithSearchDto,
  ): Promise<IPaginatedResponse<PropertyEntity[]>> {
    const { search } = queryParams;
    const alias = "property";

    const skip = queryParams.skip || 0;
    const take = queryParams.take || 10;

    const propertyQuery = this.propertyRepository
      .createQueryBuilder("property")
      .where("property.createdBy =:createdBy", { createdBy })
      .select([
        `${alias}.id`,
        `${alias}.name`,
        `${alias}.address`,
        `${alias}.squareFootage`,
        `${alias}.type`,
        `${alias}.matterportLink`,
        `${alias}.createdAt`,
      ])
      .orderBy(`${alias}.createdAt`, "DESC");

    if (search) {
      const lowerCaseSearch = search.toLowerCase();
      propertyQuery.andWhere(
        `(
        
             LOWER(property.name) ILIKE :search Or property.type::text ILIKE :search
          )`,
        { search: `%${lowerCaseSearch}%` },
      );
    }

    applyPagination({ query: propertyQuery, skip, take });

    const [data, total] = await propertyQuery.getManyAndCount();
    return {
      data,
      meta: {
        skip,
        take,
        total,
      },
    };
  }

  async getPropertyDetails(id: string, createdBy: string) {
    return await this.propertyRepository.findOneByIdAndOwnerOrFail(
      id,
      createdBy,
      {
        id: true,
        type: true,
        otherType: true,
        squareFootage: true,
        name: true,
        address: true,
        matterportLink: true,
        bathroom: true,
        bedroom: true,
        city: true,
        country: true,
        zipcode: true,
        floors: { id: true, name: true },
      },
      { floors: true },
    );
  }

  async deleteProperty(
    id: string,
    createdBy: string,
  ): Promise<IResponse<never>> {
    await this.propertyRepository.findOneByIdAndOwnerOrFail(id, createdBy);
    await this.propertyRepository.softDelete(id);
    return {
      message: "Property deleted successfully",
      success: true,
    };
  }
}
