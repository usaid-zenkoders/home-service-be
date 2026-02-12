import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PropertySpaceRepository } from "./property-space.repository";
import { SetupSpaceDto } from "./dtos/setup-space.dto";
import { CreateSpaceDto } from "./dtos/create-space.dto";
import { BreadCrumbsData, IResponse } from "src/types/common";
import { DataSource, ILike, IsNull } from "typeorm";
import { PropertySpaceEntity } from "./entities/property-space.entity";
import { GetPropertySpacesDto } from "./dtos/get-property-spaces.dto";
import { PropertyRepository } from "../repositories/property.repository";

@Injectable()
export class PropertySpaceService {
  constructor(
    private readonly propertySpaceRepository: PropertySpaceRepository,
    private readonly propertyRepository: PropertyRepository,
    private readonly dataSource: DataSource,
  ) {}

  async createManySpaces(
    payload: SetupSpaceDto,
    propertyId: string,
  ): Promise<IResponse<never>> {
    const { spaces } = payload;
    spaces.forEach((space) => ({ ...space, propertyId }));
    await this.propertySpaceRepository.bulkCreate(spaces);

    return {
      message: "Space setup successfully",
      success: true,
    };
  }

  async createSingleSpace(
    payload: CreateSpaceDto,
    propertyId: string,
  ): Promise<IResponse<never>> {
    await this.propertySpaceRepository.findbyNameOrThrow(
      payload.name,
      propertyId,
    );

    const lastCreatedOrderIndex = await this.propertySpaceRepository.findOne({
      where: { propertyId },
      order: { orderIndex: "DESC" },
      select: { id: true, orderIndex: true },
    });

    const orderIndex = lastCreatedOrderIndex?.orderIndex
      ? +lastCreatedOrderIndex.orderIndex + 1
      : 0;

    await this.propertySpaceRepository.create({
      ...payload,

      propertyId,
      orderIndex,
    });
    return {
      message: "Space created successfully",
      success: true,
    };
  }

  async getPropertySpaces(
    propertyId: string,
    queryParams: GetPropertySpacesDto,
    createdBy: string,
  ) {
    const property = await this.propertyRepository.findOneByIdAndOwnerOrFail(
      propertyId,
      createdBy,
      { id: true, spaces: { id: true } },
      { spaces: true },
    );
    const { floorId, search } = queryParams;
    const spaces = await this.propertySpaceRepository.findAll({
      where: {
        propertyId,
        parentSpaceId: IsNull(),

        ...(floorId && { floorId }),
        ...(search && { name: ILike(search) }),
      },
      select: {
        subSpaces: { id: true },
        floor: { id: true, name: true },
      },
      relations: { subSpaces: true, floor: true },
      order: { orderIndex: "DESC" },
    });

    return { spaces, property };
  }
  async getPropertySubSpaces(propertyId: string, parentSpaceId: string) {
    const [space, subSpaces] = await Promise.all([
      this.propertySpaceRepository.findByIdOrThrow(parentSpaceId),
      this.propertySpaceRepository.findAll({
        where: { propertyId, parentSpaceId },
        select: { id: true, name: true },
        order: { orderIndex: "DESC" },
      }),
    ]);

    return {
      subSpaces,
      spaceName: space?.name,
    };
  }

  async updateSpace(
    spaceId: string,
    propertyId: string,
    name: string,
  ): Promise<IResponse<never>> {
    await this.propertySpaceRepository.findOne({
      where: { id: spaceId, propertyId },
    });

    // Check if space exist with the same name
    await this.propertySpaceRepository.findbyNameOrThrow(name, spaceId);
    await this.propertySpaceRepository.update(spaceId, { name });
    return { message: "Space updated successfully", success: true };
  }

  async deleteSpace(
    propertyId: string,
    spaceId: string,
  ): Promise<IResponse<never>> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const repo = queryRunner.manager.getRepository(PropertySpaceEntity);

      const space = await repo.findOne({
        where: { propertyId, id: spaceId },
        select: { id: true, subSpaces: { id: true } },
        relations: { subSpaces: true },
      });

      if (!space) {
        throw new NotFoundException("Space not found");
      }

      await repo.softDelete(spaceId);

      // Delete subspaces
      if (space.subSpaces.length > 0) {
        await repo.softDelete(space.subSpaces.map((c) => c.id));
      }
      await queryRunner.commitTransaction();
      return {
        message: "Space delete successfully",
        success: true,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new BadRequestException(
        error?.repsonse?.message ?? "Error in deleting space",
      );
    } finally {
      await queryRunner.release();
    }
  }

  async getBreadCrumbsData(
    propertyId: string,
    spaceId: string,
    itemId?: string,
  ): Promise<BreadCrumbsData> {
    const space = await this.propertySpaceRepository.findOne({
      where: { propertyId, id: spaceId },
      select: {
        id: true,
        name: true,
        property: { id: true, name: true },
        floor: { id: true, name: true },
      },
      relations: { property: true, floor: true },
    });

    return {
      propertyName: space?.property?.name as string,
      propertyFloorName: space?.floor?.name as string,
      propertySpaceName: space?.name as string,
      propertyItemName: null, //Needs to implement
      propertyFloorId: space?.floor?.id as string, //Needs to implement
    };
  }
}
